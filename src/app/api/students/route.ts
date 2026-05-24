import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query') || ''
    const skills = searchParams.getAll('skills')
    const college = searchParams.get('college') || ''
    const domain = searchParams.getAll('domain')
    const availability = searchParams.get('availability')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit

    const where: any = {
      role: 'STUDENT',
      status: 'ACTIVE',
      studentProfile: {
        is: {},
      },
    }

    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { studentProfile: { bio: { contains: query, mode: 'insensitive' } } },
        { studentProfile: { college: { contains: query, mode: 'insensitive' } } },
      ]
    }

    if (skills.length > 0) {
      where.studentProfile = {
        ...where.studentProfile,
        skills: { hasSome: skills },
      }
    }

    if (college) {
      where.studentProfile = {
        ...where.studentProfile,
        college: { contains: college, mode: 'insensitive' },
      }
    }

    if (domain.length > 0) {
      where.studentProfile = {
        ...where.studentProfile,
        domain: { hasSome: domain },
      }
    }

    if (availability === 'true') {
      where.studentProfile = {
        ...where.studentProfile,
        availability: true,
      }
    }

    const [students, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        include: {
          studentProfile: true,
          projects: {
            where: { isPublic: true, moderationStatus: 'APPROVED' },
            take: 3,
            orderBy: { views: 'desc' },
          },
          _count: { select: { projects: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ])

    return NextResponse.json({
      students,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Students API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
