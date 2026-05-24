import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Search, Bookmark, Star, Send, ArrowRight } from 'lucide-react'
import { formatNumber } from '@/lib/utils'

export default async function RecruiterDashboardPage() {
  const session = await auth()
  const userId = session!.user.id

  const [savedCount, shortlistCount, outreachCount] = await Promise.all([
    prisma.recruiterSave.count({ where: { recruiterId: userId } }),
    prisma.shortlist.count({ where: { recruiterId: userId } }),
    prisma.outreach.count({ where: { recruiterId: userId } }),
  ])

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {session?.user.name?.split(' ')[0]}!</h1>
          <p className="text-muted-foreground mt-1">Here is your talent acquisition overview</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0">
          <Link href="/explore"><Search className="mr-2 h-4 w-4" />Discover Talent</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Saved Profiles', value: formatNumber(savedCount), icon: Bookmark, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Shortlisted', value: formatNumber(shortlistCount), icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          { label: 'Outreach Sent', value: formatNumber(outreachCount), icon: Send, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="border-white/10 bg-white/[0.02]">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bg}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/explore" className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <Search className="h-5 w-5 text-blue-400" />
                <span className="font-medium">Search the Directory</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link href="/dashboard/recruiter/shortlist" className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="font-medium">View Shortlisted Candidates</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Recent Outreach</CardTitle>
          </CardHeader>
          <CardContent>
            {outreachCount === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">You haven't contacted any candidates yet.</p>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">Check your outreach history tab to see detailed logs of your messages.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
