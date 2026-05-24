import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FolderOpen, Lightbulb, Flag, Activity } from 'lucide-react'

export default async function AdminDashboardPage() {
  const [userCount, studentCount, recruiterCount, projectCount, ideaCount, pendingReports] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.user.count({ where: { role: 'RECRUITER' } }),
    prisma.project.count(),
    prisma.idea.count(),
    prisma.report.count({ where: { status: 'PENDING' } }),
  ])

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Overview</h1>
        <p className="text-muted-foreground mt-1">System statistics and moderation queue</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: userCount, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Students', value: studentCount, icon: Users, color: 'text-violet-400', bg: 'bg-violet-500/10' },
          { label: 'Recruiters', value: recruiterCount, icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Pending Reports', value: pendingReports, icon: Flag, color: 'text-rose-400', bg: 'bg-rose-500/10' },
        ].map(stat => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="border-white/10 bg-white/[0.02]">
              <CardContent className="p-5">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg} mb-3`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader><CardTitle>Content Statistics</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-violet-500/20 flex items-center justify-center"><FolderOpen className="h-4 w-4 text-violet-400" /></div>
                  <span className="font-medium">Total Projects</span>
                </div>
                <span className="font-bold">{projectCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-amber-500/20 flex items-center justify-center"><Lightbulb className="h-4 w-4 text-amber-400" /></div>
                  <span className="font-medium">Total Ideas</span>
                </div>
                <span className="font-bold">{ideaCount}</span>
              </div>
            </div>
          </CardContent>
        </Card>


      </div>
    </div>
  )
}
