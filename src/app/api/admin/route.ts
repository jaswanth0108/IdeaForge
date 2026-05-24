import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action')

    if (action === 'analytics') {
      const [
        totalUsers,
        totalStudents,
        totalRecruiters,
        totalProjects,
        totalIdeas,
        pendingReports,
        pendingModeration,
        recentUsers,
      ] = await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { role: 'STUDENT' } }),
        prisma.user.count({ where: { role: 'RECRUITER' } }),
        prisma.project.count(),
        prisma.idea.count(),
        prisma.report.count({ where: { status: 'PENDING' } }),
        prisma.project.count({ where: { moderationStatus: 'PENDING' } }),
        prisma.user.findMany({
          take: 7,
          orderBy: { createdAt: 'desc' },
          select: { id: true, name: true, role: true, createdAt: true },
        }),
      ])

      // User growth over last 7 days
      const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date()
        d.setDate(d.getDate() - (6 - i))
        return d
      })

      const userGrowth = await Promise.all(
        days.map(async (day) => {
          const start = new Date(day)
          start.setHours(0, 0, 0, 0)
          const end = new Date(day)
          end.setHours(23, 59, 59, 999)
          const count = await prisma.user.count({
            where: { createdAt: { gte: start, lte: end } },
          })
          return {
            date: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            users: count,
          }
        })
      )

      return NextResponse.json({
        totalUsers,
        totalStudents,
        totalRecruiters,
        totalProjects,
        totalIdeas,
        pendingReports,
        pendingModeration,
        recentUsers,
        userGrowth,
      })
    }

    if (action === 'users') {
      const page = parseInt(searchParams.get('page') || '1')
      const limit = 20
      const skip = (page - 1) * limit
      const query = searchParams.get('query') || ''
      const role = searchParams.get('role') || ''

      const where: any = {}
      if (query) {
        where.OR = [
          { name: { contains: query, mode: 'insensitive' } },
          { email: { contains: query, mode: 'insensitive' } },
        ]
      }
      if (role) where.role = role

      const [users, total] = await Promise.all([
        prisma.user.findMany({
          where,
          skip,
          take: limit,
          select: {
            id: true, name: true, email: true, role: true, status: true,
            createdAt: true, avatar: true,
            _count: { select: { projects: true, ideas: true } },
          },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.user.count({ where }),
      ])

      return NextResponse.json({ users, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
    }

    if (action === 'reports') {
      const reports = await prisma.report.findMany({
        where: { status: searchParams.get('status') === 'all' ? undefined : 'PENDING' },
        include: {
          reporter: { select: { id: true, name: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 50,
      })
      return NextResponse.json(reports)
    }

    if (action === 'moderation') {
      const projects = await prisma.project.findMany({
        where: { moderationStatus: 'PENDING' },
        include: { author: { select: { id: true, name: true } } },
        orderBy: { createdAt: 'desc' },
      })
      const ideas = await prisma.idea.findMany({
        where: { moderationStatus: 'PENDING' },
        include: { author: { select: { id: true, name: true } } },
        orderBy: { createdAt: 'desc' },
      })
      return NextResponse.json({ projects, ideas })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Admin API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { action } = body

    if (action === 'update_user_status') {
      const { userId, status } = body
      const updated = await prisma.user.update({
        where: { id: userId },
        data: { status },
      })
      return NextResponse.json(updated)
    }

    if (action === 'update_user_role') {
      const { userId, role } = body
      const updated = await prisma.user.update({
        where: { id: userId },
        data: { role },
      })
      return NextResponse.json(updated)
    }

    if (action === 'moderate_project') {
      const { projectId, moderationStatus, moderationNote } = body
      const updated = await prisma.project.update({
        where: { id: projectId },
        data: { moderationStatus, moderationNote: moderationNote || null },
      })

      // Notify author
      const project = await prisma.project.findUnique({ where: { id: projectId } })
      if (project) {
        await prisma.notification.create({
          data: {
            userId: project.authorId,
            type: moderationStatus === 'APPROVED' ? 'PROJECT_APPROVED' : 'PROJECT_REJECTED',
            title: moderationStatus === 'APPROVED' ? 'Project Approved' : 'Project Requires Changes',
            body: moderationStatus === 'APPROVED'
              ? `Your project "${project.title}" has been approved.`
              : `Your project "${project.title}" needs attention: ${moderationNote || 'Please review.'}`,
            referenceId: projectId,
            referenceType: 'PROJECT',
          },
        })
      }

      return NextResponse.json(updated)
    }

    if (action === 'resolve_report') {
      const { reportId, status, adminNote } = body
      const updated = await prisma.report.update({
        where: { id: reportId },
        data: { status, adminNote, resolvedAt: new Date() },
      })
      return NextResponse.json(updated)
    }

    if (action === 'delete_user') {
      const { userId } = body
      await prisma.user.delete({ where: { id: userId } })
      return NextResponse.json({ message: 'User deleted' })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
