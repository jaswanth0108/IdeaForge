import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const status = body.status || body.action
    if (!['ACCEPTED', 'REJECTED', 'WITHDRAWN'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    const collab = await prisma.collaborationRequest.findUnique({
      where: { id },
      include: { fromUser: { select: { name: true } }, project: { select: { title: true } } },
    })

    if (!collab) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    // Only recipient can accept/reject; only sender can withdraw
    if (status === 'WITHDRAWN' && collab.fromUserId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
    if (['ACCEPTED', 'REJECTED'].includes(status) && collab.toUserId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const updated = await prisma.collaborationRequest.update({
      where: { id },
      data: { status },
    })

    // If accepted and projectId, add to team
    if (status === 'ACCEPTED' && collab.projectId) {
      await prisma.teamMember.upsert({
        where: { projectId_userId: { projectId: collab.projectId, userId: collab.fromUserId } },
        create: { projectId: collab.projectId, userId: collab.fromUserId, role: collab.role || 'Member', contribution: 0 },
        update: {},
      })
    }

    // Notification to the requester
    const notifType = status === 'ACCEPTED' ? 'TEAM_ACCEPTED' : status === 'REJECTED' ? 'TEAM_REJECTED' : 'SYSTEM'
    if (status !== 'WITHDRAWN') {
      await prisma.notification.create({
        data: {
          userId: collab.fromUserId,
          type: notifType,
          title: status === 'ACCEPTED' ? 'Collaboration Accepted!' : 'Collaboration Update',
          body: status === 'ACCEPTED'
            ? `Your request was accepted${collab.project ? ` for ${collab.project.title}` : ''}.`
            : `Your collaboration request was not accepted this time.`,
          referenceId: collab.id,
          referenceType: 'COLLABORATION',
        },
      })
    }

    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
