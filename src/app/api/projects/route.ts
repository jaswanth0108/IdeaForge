import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { projectSchema } from '@/lib/validations'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query') || ''
    const techStack = searchParams.getAll('tech')
    const type = searchParams.get('type') || ''
    const authorId = searchParams.get('authorId') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit

    const where: any = {
      isPublic: true,
      moderationStatus: 'APPROVED',
    }

    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ]
    }

    if (techStack.length > 0) {
      where.techStack = { hasSome: techStack }
    }

    if (type) {
      where.type = type
    }

    if (authorId) {
      where.authorId = authorId
    }

    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        skip,
        take: limit,
        include: {
          author: {
            select: { id: true, name: true, avatar: true, studentProfile: { select: { college: true } } },
          },
          teamMembers: {
            include: {
              user: { select: { id: true, name: true, avatar: true } },
            },
            take: 5,
          },
          _count: { select: { teamMembers: true } },
        },
        orderBy: { views: 'desc' },
      }),
      prisma.project.count({ where }),
    ])

    return NextResponse.json({
      projects,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Projects API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'STUDENT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const data = projectSchema.parse(body)

    const project = await prisma.project.create({
      data: {
        authorId: session.user.id,
        title: data.title,
        description: data.description,
        techStack: data.techStack,
        githubUrl: data.githubUrl || null,
        demoUrl: data.demoUrl || null,
        type: data.type,
        status: data.status || 'active',
        isPublic: data.isPublic,
        impactMetrics: data.impactMetrics as any,
        moderationStatus: 'APPROVED',
      },
    })

    // Add author as team member
    await prisma.teamMember.create({
      data: {
        projectId: project.id,
        userId: session.user.id,
        role: 'Author',
        contribution: 100,
      },
    })

    return NextResponse.json(project, { status: 201 })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error('Create project error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
