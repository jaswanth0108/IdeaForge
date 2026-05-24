import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { FolderOpen, Lightbulb, Users, Eye, Bell, Plus, ArrowRight, TrendingUp } from 'lucide-react'
import { formatNumber } from '@/lib/utils'

export default async function StudentDashboardPage() {
  const session = await auth()
  const userId = session!.user.id

  const [profile, projects, ideas, collabRequests, notifications, recentViews] = await Promise.all([
    prisma.studentProfile.findUnique({ where: { userId } }),
    prisma.project.findMany({ where: { authorId: userId }, orderBy: { createdAt: 'desc' }, take: 5 }),
    prisma.idea.findMany({ where: { authorId: userId }, orderBy: { createdAt: 'desc' }, take: 5 }),
    prisma.collaborationRequest.count({ where: { toUserId: userId, status: 'PENDING' } }),
    prisma.notification.count({ where: { userId, isRead: false } }),
    prisma.profileView.count({ where: { viewedId: userId } }),
  ])

  const totalProjectViews = projects.reduce((sum, p) => sum + p.views, 0)

  // Profile completeness
  const fields = [profile?.bio, profile?.college, profile?.github, profile?.linkedin, profile?.skills?.length, profile?.domain?.length]
  const completeness = Math.round((fields.filter(Boolean).length / fields.length) * 100)

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {session?.user.name?.split(' ')[0]}! 👋</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your profile</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0">
          <Link href="/dashboard/student/projects/new"><Plus className="mr-2 h-4 w-4" />New Project</Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Profile Views', value: formatNumber(recentViews), icon: Eye, color: 'text-violet-400', bg: 'bg-violet-500/10' },
          { label: 'Project Views', value: formatNumber(totalProjectViews), icon: TrendingUp, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Projects', value: projects.length, icon: FolderOpen, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Pending Requests', value: collabRequests, icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="border-white/10 bg-white/[0.02] hover:bg-white/5 transition-colors">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Completeness */}
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Profile Completeness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl font-bold text-violet-400">{completeness}%</span>
              {completeness < 100 && (
                <Button size="sm" variant="outline" asChild>
                  <Link href="/dashboard/student/profile">Complete Profile</Link>
                </Button>
              )}
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              {[
                { label: 'Bio', done: !!profile?.bio },
                { label: 'College', done: !!profile?.college },
                { label: 'GitHub', done: !!profile?.github },
                { label: 'LinkedIn', done: !!profile?.linkedin },
                { label: 'Skills', done: (profile?.skills?.length ?? 0) > 0 },
                { label: 'Domain', done: (profile?.domain?.length ?? 0) > 0 },
              ].map(f => (
                <div key={f.label} className="flex items-center gap-1.5">
                  <div className={`h-1.5 w-1.5 rounded-full ${f.done ? 'bg-green-400' : 'bg-white/20'}`} />
                  {f.label}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Projects */}
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">Recent Projects</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/student/projects" className="flex items-center gap-1 text-xs">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {projects.length === 0 ? (
              <div className="text-center py-6">
                <FolderOpen className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No projects yet</p>
                <Button size="sm" asChild className="mt-3">
                  <Link href="/dashboard/student/projects/new">Add your first project</Link>
                </Button>
              </div>
            ) : (
              projects.map(p => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm font-medium line-clamp-1">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.views} views</p>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/dashboard/student/projects/${p.id}/edit`}>Edit</Link>
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'New Project', icon: FolderOpen, href: '/dashboard/student/projects/new', color: 'from-violet-600 to-indigo-600' },
            { label: 'New Idea', icon: Lightbulb, href: '/dashboard/student/ideas/new', color: 'from-amber-500 to-orange-500' },
            { label: 'View Teams', icon: Users, href: '/dashboard/student/teams', color: 'from-emerald-500 to-teal-500' },
            { label: 'Notifications', icon: Bell, href: '/dashboard/student/notifications', color: 'from-rose-500 to-pink-500' },
          ].map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200 group"
              >
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-xs font-medium text-center">{action.label}</span>
              </Link>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
