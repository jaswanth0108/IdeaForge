import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import AdminModerationClient from '@/components/admin/AdminModerationClient'

export default async function AdminModerationPage() {
  const [projects, ideas] = await Promise.all([
    prisma.project.findMany({
      include: { author: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.idea.findMany({
      include: { author: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    }),
  ])

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Content Moderation & Rating</h1>
        <p className="text-muted-foreground mt-1">Review, moderate, and rate platform content.</p>
      </div>
      <AdminModerationClient initialProjects={projects} initialIdeas={ideas} />
    </div>
  )
}
