import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const session = await auth()

    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        studentProfile: true,
        projects: {
          where: { isPublic: true, moderationStatus: 'APPROVED' },
          include: {
            teamMembers: { include: { user: { select: { id: true, name: true, avatar: true } } } },
          },
          orderBy: { views: 'desc' },
        },
        ideas: {
          where: { isPublic: true, moderationStatus: 'APPROVED' },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: { projects: true, ideas: true },
        },
      },
    })

    if (!user || user.role !== 'STUDENT') {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    // Record profile view (only if viewer is different user)
    if (session?.user?.id && session.user.id !== id) {
      await prisma.profileView.create({
        data: { viewedId: id, viewerId: session.user.id },
      })

      // Increment view count
      await prisma.studentProfile.update({
        where: { userId: id },
        data: { profileViews: { increment: 1 } },
      })

      // Create notification for the viewed student
      await prisma.notification.create({
        data: {
          userId: id,
          type: 'PROFILE_VIEW',
          title: 'Someone viewed your profile',
          body: `A ${session.user.role.toLowerCase()} viewed your profile.`,
          referenceId: session.user.id,
          referenceType: 'USER',
        },
      })
    }

    // Remove password
    const { password: _, ...safeUser } = user as any

    return NextResponse.json(safeUser)
  } catch (error) {
    console.error('Student profile error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
