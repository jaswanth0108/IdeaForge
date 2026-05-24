import { prisma } from '@/lib/prisma'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ExploreClient from '@/components/shared/ExploreClient'
import { auth } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Explore Student Talent',
  description: 'Discover talented students by skills, college, domain, and availability.',
}

interface Props {
  searchParams: Promise<{
    query?: string
    skills?: string | string[]
    college?: string
    domain?: string | string[]
    availability?: string
    page?: string
  }>
}

export default async function ExplorePage(props: Props) {
  const session = await auth()
  const searchParams = await props.searchParams
  const skills = Array.isArray(searchParams.skills) ? searchParams.skills : searchParams.skills ? [searchParams.skills] : []
  const domain = Array.isArray(searchParams.domain) ? searchParams.domain : searchParams.domain ? [searchParams.domain] : []
  const page = parseInt(searchParams.page || '1')
  const limit = 12
  const skip = (page - 1) * limit

  const where: any = { role: 'STUDENT', status: 'ACTIVE' }

  if (searchParams.query) {
    where.OR = [
      { name: { contains: searchParams.query, mode: 'insensitive' } },
      { studentProfile: { bio: { contains: searchParams.query, mode: 'insensitive' } } },
      { studentProfile: { college: { contains: searchParams.query, mode: 'insensitive' } } },
    ]
  }
  if (skills.length > 0) where.studentProfile = { ...where.studentProfile, skills: { hasSome: skills } }
  if (domain.length > 0) where.studentProfile = { ...where.studentProfile, domain: { hasSome: domain } }
  if (searchParams.college) where.studentProfile = { ...where.studentProfile, college: { contains: searchParams.college, mode: 'insensitive' } }
  if (searchParams.availability === 'true') where.studentProfile = { ...where.studentProfile, availability: true }

  const [students, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      include: {
        studentProfile: true,
        projects: { where: { isPublic: true, moderationStatus: 'APPROVED' }, take: 2, orderBy: { views: 'desc' } },
        _count: { select: { projects: true } },
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.user.count({ where }),
  ])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {session?.user && (
            <div className="mb-6">
              <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground -ml-4">
                <Link href="/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
              </Button>
            </div>
          )}
          <div className="mb-10">
            <h1 className="text-4xl font-bold mb-2">
              Discover{' '}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Student Talent
              </span>
            </h1>
            <p className="text-muted-foreground">Find exceptional students by skills, domain, and college</p>
          </div>
          <ExploreClient
            initialStudents={students as any}
            total={total}
            currentPage={page}
            initialFilters={{ query: searchParams.query, skills, domain, college: searchParams.college, availability: searchParams.availability === 'true' }}
          />
        </div>
      </main>
      <Footer />
    </>
  )
}
