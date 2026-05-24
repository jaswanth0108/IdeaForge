import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { ideaSchema } from '@/lib/validations'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const idea = await prisma.idea.findUnique({
      where: { id: params.id },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, studentProfile: true },
        },
        collabRequests: {
          where: { status: 'PENDING' },
          select: { id: true, fromUserId: true, message: true, createdAt: true },
        },
      },
    })

    if (!idea) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    await prisma.idea.update({ where: { id: params.id }, data: { views: { increment: 1 } } })

    return NextResponse.json(idea)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const idea = await prisma.idea.findUnique({ where: { id: params.id } })
    if (!idea) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (idea.authorId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const data = ideaSchema.parse(body)
    const updated = await prisma.idea.update({ where: { id: params.id }, data })

    return NextResponse.json(updated)
  } catch (error: any) {
    if (error.name === 'ZodError') return NextResponse.json({ error: error.errors }, { status: 400 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const idea = await prisma.idea.findUnique({ where: { id: params.id } })
    if (!idea) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (idea.authorId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await prisma.idea.delete({ where: { id: params.id } })
    return NextResponse.json({ message: 'Idea deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
