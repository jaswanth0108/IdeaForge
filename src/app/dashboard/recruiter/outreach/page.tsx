import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Send, Clock, CheckCircle2, MailOpen } from 'lucide-react'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials, formatDate } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export default async function RecruiterOutreachPage() {
  const session = await auth()
  const userId = session!.user.id

  const outreaches = await prisma.outreach.findMany({
    where: { recruiterId: userId },
    orderBy: { sentAt: 'desc' },
    include: {
      student: {
        select: { id: true, name: true, avatar: true }
      }
    }
  })

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'SENT': return <Clock className="h-4 w-4 text-blue-400" />
      case 'READ': return <MailOpen className="h-4 w-4 text-emerald-400" />
      case 'REPLIED': return <CheckCircle2 className="h-4 w-4 text-violet-400" />
      default: return null
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Outreach History</h1>
        <p className="text-muted-foreground mt-1">Track messages and emails sent to candidates.</p>
      </div>

      {outreaches.length === 0 ? (
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Send className="h-5 w-5 text-blue-400" /> Communication Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">No outreach history available.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {outreaches.map((outreach) => (
            <Card key={outreach.id} className="border-white/10 bg-white/[0.02]">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={outreach.student.avatar ?? ''} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white text-xs">{getInitials(outreach.student.name)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">Sent to <Link href={`/students/${outreach.student.id}`} className="hover:underline">{outreach.student.name}</Link></span>
                      <span className="text-muted-foreground text-sm">· {formatDate(outreach.sentAt)}</span>
                    </div>
                    <h3 className="font-semibold mb-1">{outreach.subject}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{outreach.message}</p>
                  </div>
                  <div className="flex items-start md:items-end flex-col shrink-0">
                    <Badge variant="outline" className="flex items-center gap-1.5 bg-white/5">
                      {getStatusIcon(outreach.status)}
                      {outreach.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
