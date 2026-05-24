import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye, Edit, Lightbulb } from 'lucide-react'
import DeleteIdeaButton from '@/components/student/DeleteIdeaButton'

const STAGE_COLORS: Record<string, string> = {
  CONCEPT: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  RESEARCH: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  PROTOTYPE: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  MVP: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  SCALING: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
}

const STATUS_COLORS: Record<string, string> = {
  OPEN: 'bg-green-500/20 text-green-300 border-green-500/30',
  IN_PROGRESS: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  COMPLETED: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  ABANDONED: 'bg-red-500/20 text-red-300 border-red-500/30',
}

export default async function StudentIdeasPage() {
  const session = await auth()
  const ideas = await prisma.idea.findMany({
    where: { authorId: session!.user.id },
    include: {
      _count: { select: { collabRequests: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">My Ideas</h1>
          <p className="text-muted-foreground mt-1">{ideas.length} idea{ideas.length !== 1 ? 's' : ''}</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0">
          <Link href="/dashboard/student/ideas/new">
            <Plus className="mr-2 h-4 w-4" />New Idea
          </Link>
        </Button>
      </div>

      {ideas.length === 0 ? (
        <div className="text-center py-20 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="text-6xl mb-4">💡</div>
          <h2 className="text-xl font-semibold mb-2">No ideas yet</h2>
          <p className="text-muted-foreground mb-6">Share your ideas and find collaborators to bring them to life</p>
          <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-0">
            <Link href="/dashboard/student/ideas/new">
              <Plus className="mr-2 h-4 w-4" />Share your first idea
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {ideas.map(idea => (
            <div key={idea.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:bg-white/5 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <Lightbulb className="h-4 w-4 text-amber-400 shrink-0" />
                    <h2 className="font-semibold text-lg leading-tight">{idea.title}</h2>
                    <Badge className={`text-xs border ${STAGE_COLORS[idea.stage] ?? ''}`}>{idea.stage}</Badge>
                    <Badge className={`text-xs border ${STATUS_COLORS[idea.status] ?? ''}`}>{idea.status.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{idea.problem}</p>
                  {idea.tags && idea.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {idea.tags.slice(0, 6).map(tag => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {idea.views ?? 0} views
                    </span>
                    <span>{idea._count.collabRequests} collaboration requests</span>
                    {!idea.isPublic && (
                      <span className="text-amber-500/70">Private</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/dashboard/student/ideas/${idea.id}/edit`}>
                      <Edit className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <DeleteIdeaButton ideaId={idea.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
