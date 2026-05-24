import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { ideaSchema } from '@/lib/validations'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query') || ''
    const stage = searchParams.get('stage') || ''
    const status = searchParams.get('status') || ''
    const authorId = searchParams.get('authorId') || ''
    const tags = searchParams.getAll('tags')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit

    const where: any = { isPublic: true, moderationStatus: 'APPROVED' }

    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { problem: { contains: query, mode: 'insensitive' } },
        { solution: { contains: query, mode: 'insensitive' } },
      ]
    }
    if (stage) where.stage = stage
    if (status) where.status = status
    if (authorId) where.authorId = authorId
    if (tags.length > 0) where.tags = { hasSome: tags }

    const [ideas, total] = await Promise.all([
      prisma.idea.findMany({
        where,
        skip,
        take: limit,
        include: {
          author: {
            select: { id: true, name: true, avatar: true, studentProfile: { select: { college: true } } },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.idea.count({ where }),
    ])

    return NextResponse.json({ ideas, pagination: { page, limit, total, pages: Math.ceil(total / limit) } })
  } catch (error) {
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
    const data = ideaSchema.parse(body)

    const idea = await prisma.idea.create({
      data: {
        authorId: session.user.id,
        title: data.title,
        problem: data.problem,
        solution: data.solution,
        targetUsers: data.targetUsers,
        stage: data.stage,
        status: data.status,
        collaborationNeeds: data.collaborationNeeds || [],
        tags: data.tags || [],
        isPublic: data.isPublic,
        moderationStatus: 'APPROVED',
      },
    })

    return NextResponse.json(idea, { status: 201 })
  } catch (error: any) {
    if (error.name === 'ZodError') return NextResponse.json({ error: error.errors }, { status: 400 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
