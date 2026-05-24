import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Star, TrendingUp, Lightbulb, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { auth } from '@/lib/auth'

export default async function LeaderboardPage() {
  const session = await auth()

  const [topProjects, topIdeas] = await Promise.all([
    prisma.project.findMany({
      where: { adminRating: { not: null }, isPublic: true },
      orderBy: { adminRating: 'desc' },
      take: 10,
      include: { author: { select: { name: true, avatar: true } } },
    }),
    prisma.idea.findMany({
      where: { adminRating: { not: null }, isPublic: true },
      orderBy: { adminRating: 'desc' },
      take: 10,
      include: { author: { select: { name: true, avatar: true } } },
    }),
  ])

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      {session?.user && (
        <div>
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground -ml-4">
            <Link href="/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
          </Button>
        </div>
      )}
      <div className="text-center mb-12 mt-4">
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-600 flex items-center justify-center gap-3">
          <Trophy className="h-10 w-10 text-amber-500" />
          Global Leaderboard
          <Trophy className="h-10 w-10 text-amber-500" />
        </h1>
        <p className="text-muted-foreground text-lg">Discover the highest-rated projects and ideas on IdeaForge.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Star className="h-5 w-5 text-violet-400" /> Top Projects
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topProjects.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No rated projects yet.</p>
            ) : (
              topProjects.map((project, i) => (
                <div key={project.id} className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5 relative overflow-hidden group hover:bg-white/10 transition-all">
                  <div className={`flex items-center justify-center h-10 w-10 rounded-full font-bold text-lg shrink-0 ${i === 0 ? 'bg-amber-500/20 text-amber-500' : i === 1 ? 'bg-slate-300/20 text-slate-300' : i === 2 ? 'bg-orange-700/20 text-orange-400' : 'bg-white/5 text-muted-foreground'}`}>
                    #{i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/projects/${project.id}`} className="font-semibold text-lg hover:underline truncate block">
                      {project.title}
                    </Link>
                    <p className="text-sm text-muted-foreground truncate">by {project.author.name}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <Badge className="bg-emerald-500/20 text-emerald-400 text-sm px-2 py-0.5">
                      {project.adminRating} / 100
                    </Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {project.views} views</span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Lightbulb className="h-5 w-5 text-amber-400" /> Top Ideas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topIdeas.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No rated ideas yet.</p>
            ) : (
              topIdeas.map((idea, i) => (
                <div key={idea.id} className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5 relative overflow-hidden group hover:bg-white/10 transition-all">
                  <div className={`flex items-center justify-center h-10 w-10 rounded-full font-bold text-lg shrink-0 ${i === 0 ? 'bg-amber-500/20 text-amber-500' : i === 1 ? 'bg-slate-300/20 text-slate-300' : i === 2 ? 'bg-orange-700/20 text-orange-400' : 'bg-white/5 text-muted-foreground'}`}>
                    #{i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/ideas/${idea.id}`} className="font-semibold text-lg hover:underline truncate block">
                      {idea.title}
                    </Link>
                    <p className="text-sm text-muted-foreground truncate">by {idea.author.name}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <Badge className="bg-emerald-500/20 text-emerald-400 text-sm px-2 py-0.5">
                      {idea.adminRating} / 100
                    </Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {idea.views} views</span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
