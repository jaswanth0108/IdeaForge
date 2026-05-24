import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { projectSchema } from '@/lib/validations'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const session = await auth()
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true, name: true, avatar: true,
            studentProfile: { select: { college: true, domain: true, skills: true } },
          },
        },
        teamMembers: {
          include: { user: { select: { id: true, name: true, avatar: true } } },
        },
        _count: { select: { collabRequests: true } },
      },
    })

    if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (!project.isPublic && project.authorId !== session?.user?.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Increment views
    await prisma.project.update({
      where: { id },
      data: { views: { increment: 1 } },
    })

    return NextResponse.json(project)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const project = await prisma.project.findUnique({ where: { id } })
    if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (project.authorId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const data = projectSchema.parse(body)

    const updated = await prisma.project.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        techStack: data.techStack,
        githubUrl: data.githubUrl || null,
        demoUrl: data.demoUrl || null,
        type: data.type,
        status: data.status,
        isPublic: data.isPublic,
        impactMetrics: data.impactMetrics as any,
      },
    })

    return NextResponse.json(updated)
  } catch (error: any) {
    if (error.name === 'ZodError') return NextResponse.json({ error: error.errors }, { status: 400 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const project = await prisma.project.findUnique({ where: { id } })
    if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (project.authorId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await prisma.project.delete({ where: { id } })
    return NextResponse.json({ message: 'Project deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
