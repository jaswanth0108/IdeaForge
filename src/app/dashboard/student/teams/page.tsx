import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials, formatRelativeTime } from '@/lib/utils'
import CollabRequestActions from '@/components/student/CollabRequestActions'
import Link from 'next/link'

export default async function TeamsPage() {
  const session = await auth()
  const userId = session!.user.id

  const [incomingRequests, outgoingRequests, myTeams] = await Promise.all([
    prisma.collaborationRequest.findMany({
      where: { toUserId: userId, status: 'PENDING' },
      include: {
        fromUser: { select: { id: true, name: true, avatar: true } },
        project: { select: { id: true, title: true } },
        idea: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.collaborationRequest.findMany({
      where: { fromUserId: userId },
      include: {
        toUser: { select: { id: true, name: true, avatar: true } },
        project: { select: { id: true, title: true } },
        idea: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.teamMember.findMany({
      where: { userId },
      include: {
        project: { select: { id: true, title: true, type: true, authorId: true } },
      },
      orderBy: { joinedAt: 'desc' },
    }),
  ])

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Teams & Collaboration</h1>
        <p className="text-muted-foreground mt-1">Manage your team memberships and requests</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-white/10 bg-white/[0.02]">
            <CardHeader><CardTitle className="flex items-center justify-between"><span>Incoming Requests</span> {incomingRequests.length > 0 && <Badge className="bg-emerald-500/20 text-emerald-400">{incomingRequests.length}</Badge>}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {incomingRequests.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No pending incoming requests</p>
              ) : (
                incomingRequests.map(req => (
                  <div key={req.id} className="p-4 rounded-xl border border-white/5 bg-white/5">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10"><AvatarImage src={req.fromUser.avatar ?? ''} /><AvatarFallback>{getInitials(req.fromUser.name)}</AvatarFallback></Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <Link href={`/students/${req.fromUser.id}`} className="font-semibold hover:underline">{req.fromUser.name}</Link>
                          {' '}wants to join your{' '}
                          <span className="font-semibold">{req.project?.title || req.idea?.title}</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 mb-2">{req.message}</p>
                        <CollabRequestActions requestId={req.id} />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/[0.02]">
            <CardHeader><CardTitle>Outgoing Requests</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {outgoingRequests.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No outgoing requests</p>
              ) : (
                outgoingRequests.map(req => (
                  <div key={req.id} className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-sm">You asked to join <span className="font-semibold">{req.project?.title || req.idea?.title}</span></p>
                      <p className="text-xs text-muted-foreground mt-1">{formatRelativeTime(req.createdAt)}</p>
                    </div>
                    <Badge variant="outline" className={
                      req.status === 'ACCEPTED' ? 'border-emerald-500/50 text-emerald-400' :
                      req.status === 'REJECTED' ? 'border-red-500/50 text-red-400' : 'text-muted-foreground'
                    }>{req.status}</Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="border-white/10 bg-white/[0.02] h-full">
            <CardHeader><CardTitle>My Teams</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {myTeams.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">You are not part of any teams yet.</p>
              ) : (
                myTeams.map(team => {
                  const item = team.project
                  const isOwner = item?.authorId === userId
                  return (
                    <div key={team.id} className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between">
                      <div>
                        <Link href={`/projects/${item?.id}`} className="font-semibold text-sm hover:underline">{item?.title}</Link>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="outline" className="text-[10px]">Project</Badge>
                          <Badge variant="outline" className="text-[10px]">{team.role.replace('_', ' ')}</Badge>
                        </div>
                      </div>
                      {isOwner && <Badge className="bg-violet-500/20 text-violet-300">Owner</Badge>}
                    </div>
                  )
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
