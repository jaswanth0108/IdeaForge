import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { outreachSchema } from '@/lib/validations'

// GET recruiter saves
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'RECRUITER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action') // saves | shortlist | outreach

    if (action === 'saves') {
      const saves = await prisma.recruiterSave.findMany({
        where: { recruiterId: session.user.id },
        include: {
          project: {
            include: {
              author: { select: { id: true, name: true, avatar: true } },
            },
          },
        },
        orderBy: { savedAt: 'desc' },
      })

      // For PROFILE saves, fetch the users
      const profileSaves = saves.filter(s => s.targetType === 'PROFILE')
      const profileUsers = await prisma.user.findMany({
        where: { id: { in: profileSaves.map(s => s.targetId) } },
        include: { studentProfile: true },
      })

      return NextResponse.json({ saves, profileUsers })
    }

    if (action === 'shortlist') {
      const shortlist = await prisma.shortlist.findMany({
        where: { recruiterId: session.user.id },
        include: {
          student: {
            include: { studentProfile: true },
            select: {
              id: true, name: true, avatar: true, email: true,
              studentProfile: true,
              _count: { select: { projects: true } },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      })
      return NextResponse.json(shortlist)
    }

    if (action === 'outreach') {
      const outreach = await prisma.outreach.findMany({
        where: { recruiterId: session.user.id },
        include: {
          student: {
            select: { id: true, name: true, avatar: true, studentProfile: { select: { college: true } } },
          },
        },
        orderBy: { sentAt: 'desc' },
      })
      return NextResponse.json(outreach)
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST recruiter actions: save, shortlist, outreach
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'RECRUITER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { action } = body

    if (action === 'save') {
      const { targetType, targetId, projectId } = body
      const save = await prisma.recruiterSave.upsert({
        where: { recruiterId_targetType_targetId: { recruiterId: session.user.id, targetType, targetId } },
        create: { recruiterId: session.user.id, targetType, targetId, projectId: projectId || null },
        update: {},
      })
      return NextResponse.json(save)
    }

    if (action === 'unsave') {
      const { targetType, targetId } = body
      await prisma.recruiterSave.deleteMany({
        where: { recruiterId: session.user.id, targetType, targetId },
      })
      return NextResponse.json({ message: 'Removed from saved' })
    }

    if (action === 'shortlist') {
      const { studentId, notes } = body
      const shortlist = await prisma.shortlist.upsert({
        where: { recruiterId_studentId: { recruiterId: session.user.id, studentId } },
        create: { recruiterId: session.user.id, studentId, notes },
        update: { notes },
      })

      // Notify student
      const recruiter = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { recruiterProfile: true },
      })
      await prisma.notification.create({
        data: {
          userId: studentId,
          type: 'SHORTLISTED',
          title: "You've been shortlisted!",
          body: `${recruiter?.name} from ${recruiter?.recruiterProfile?.company} added you to their shortlist.`,
          referenceId: session.user.id,
          referenceType: 'RECRUITER',
        },
      })

      return NextResponse.json(shortlist)
    }

    if (action === 'remove_shortlist') {
      const { studentId } = body
      await prisma.shortlist.deleteMany({
        where: { recruiterId: session.user.id, studentId },
      })
      return NextResponse.json({ message: 'Removed from shortlist' })
    }

    if (action === 'outreach') {
      const data = outreachSchema.parse(body)
      const outreach = await prisma.outreach.create({
        data: {
          recruiterId: session.user.id,
          studentId: data.studentId,
          subject: data.subject,
          message: data.message,
        },
      })

      const recruiter = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { recruiterProfile: true },
      })

      await prisma.notification.create({
        data: {
          userId: data.studentId,
          type: 'OUTREACH_RECEIVED',
          title: `Message from ${recruiter?.recruiterProfile?.company || recruiter?.name}`,
          body: `Subject: ${data.subject}`,
          referenceId: outreach.id,
          referenceType: 'OUTREACH',
        },
      })

      return NextResponse.json(outreach, { status: 201 })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error: any) {
    if (error.name === 'ZodError') return NextResponse.json({ error: error.errors }, { status: 400 })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
