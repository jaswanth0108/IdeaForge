import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { collaborationRequestSchema } from '@/lib/validations'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const type = new URL(request.url).searchParams.get('type') // sent | received

    const where = type === 'sent'
      ? { fromUserId: session.user.id }
      : { toUserId: session.user.id }

    const requests = await prisma.collaborationRequest.findMany({
      where,
      include: {
        fromUser: { select: { id: true, name: true, avatar: true, studentProfile: { select: { college: true, skills: true } } } },
        toUser: { select: { id: true, name: true, avatar: true } },
        project: { select: { id: true, title: true } },
        idea: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(requests)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const data = collaborationRequestSchema.parse(body)

    // Check for existing pending request
    const existing = await prisma.collaborationRequest.findFirst({
      where: {
        fromUserId: session.user.id,
        toUserId: data.toUserId,
        projectId: data.projectId || null,
        ideaId: data.ideaId || null,
        status: 'PENDING',
      },
    })

    if (existing) {
      return NextResponse.json({ error: 'Request already pending' }, { status: 409 })
    }

    const collab = await prisma.collaborationRequest.create({
      data: {
        fromUserId: session.user.id,
        toUserId: data.toUserId,
        projectId: data.projectId || null,
        ideaId: data.ideaId || null,
        type: data.type,
        message: data.message || null,
        role: data.role || null,
      },
    })

    // Create notification
    const notifType = data.type === 'INVITE' ? 'TEAM_INVITE' : 'TEAM_APPLY'
    const sender = await prisma.user.findUnique({ where: { id: session.user.id }, select: { name: true } })

    await prisma.notification.create({
      data: {
        userId: data.toUserId,
        type: notifType,
        title: data.type === 'INVITE' ? 'Team Invitation' : 'Collaboration Request',
        body: data.type === 'INVITE'
          ? `${sender?.name} invited you to collaborate.`
          : `${sender?.name} applied to join your project.`,
        referenceId: collab.id,
        referenceType: 'COLLABORATION',
      },
    })

    return NextResponse.json(collab, { status: 201 })
  } catch (error: any) {
    if (error.name === 'ZodError') return NextResponse.json({ error: error.errors }, { status: 400 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
