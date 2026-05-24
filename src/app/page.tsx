import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/landing/Hero'
import Features from '@/components/landing/Features'
import Stats from '@/components/landing/Stats'
import HowItWorks from '@/components/landing/HowItWorks'
import FeaturedProjects from '@/components/landing/FeaturedProjects'
import Testimonials from '@/components/landing/Testimonials'
import CTA from '@/components/landing/CTA'
import { prisma } from '@/lib/prisma'

export default async function HomePage() {
  const [projectCount, studentCount, recruiterCount] = await Promise.all([
    prisma.project.count({ where: { isPublic: true, moderationStatus: 'APPROVED' } }),
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.user.count({ where: { role: 'RECRUITER' } }),
  ])

  const featuredProjects = await prisma.project.findMany({
    where: { isPublic: true, moderationStatus: 'APPROVED' },
    include: {
      author: { select: { name: true, avatar: true, studentProfile: { select: { college: true } } } },
      teamMembers: { take: 4, include: { user: { select: { name: true, avatar: true } } } },
    },
    orderBy: { views: 'desc' },
    take: 6,
  })

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats studentCount={studentCount} projectCount={projectCount} recruiterCount={recruiterCount} />
        <Features />
        <HowItWorks />
        <FeaturedProjects projects={featuredProjects as any} />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
