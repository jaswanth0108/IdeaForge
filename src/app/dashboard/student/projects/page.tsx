import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, ExternalLink, Code, Eye, Edit } from 'lucide-react'
import { formatNumber, getProjectTypeColor } from '@/lib/utils'
import DeleteProjectButton from '@/components/student/DeleteProjectButton'

export default async function StudentProjectsPage() {
  const session = await auth()
  const projects = await prisma.project.findMany({
    where: { authorId: session!.user.id },
    include: {
      teamMembers: { include: { user: { select: { id: true, name: true, avatar: true } } } },
      _count: { select: { collabRequests: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">My Projects</h1>
          <p className="text-muted-foreground mt-1">{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0">
          <Link href="/dashboard/student/projects/new"><Plus className="mr-2 h-4 w-4" />New Project</Link>
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="text-6xl mb-4">🚀</div>
          <h2 className="text-xl font-semibold mb-2">No projects yet</h2>
          <p className="text-muted-foreground mb-6">Showcase your work and get noticed by recruiters</p>
          <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-0">
            <Link href="/dashboard/student/projects/new"><Plus className="mr-2 h-4 w-4" />Add your first project</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map(project => (
            <div key={project.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:bg-white/5 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h2 className="font-semibold text-lg leading-tight">{project.title}</h2>
                    <Badge className={`text-xs ${getProjectTypeColor(project.type)}`}>{project.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.techStack.slice(0, 6).map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {formatNumber(project.views)} views</span>
                    <span>{project.teamMembers.length} team members</span>
                    <span>{project._count.collabRequests} requests</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                      <Code className="h-4 w-4" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/dashboard/student/projects/${project.id}/edit`}><Edit className="h-3.5 w-3.5" /></Link>
                  </Button>
                  <DeleteProjectButton projectId={project.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
