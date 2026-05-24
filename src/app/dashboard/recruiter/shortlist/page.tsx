import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Star, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'

export default async function RecruiterShortlistPage() {
  const session = await auth()
  const userId = session!.user.id

  const shortlists = await prisma.shortlist.findMany({
    where: { recruiterId: userId },
    orderBy: { createdAt: 'desc' },
    include: {
      student: {
        include: { studentProfile: true }
      }
    }
  })

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Shortlisted Candidates</h1>
        <p className="text-muted-foreground mt-1">Review candidates you've shortlisted for outreach.</p>
      </div>

      {shortlists.length === 0 ? (
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Star className="h-5 w-5 text-yellow-400" /> Your Shortlist</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">No candidates shortlisted yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {shortlists.map(({ student, notes, id }) => (
            <Link href={`/students/${student.id}`} key={id} className="block group">
              <Card className="border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/5 transition-all">
                <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 ring-2 ring-yellow-500/20">
                      <AvatarImage src={student.avatar ?? ''} />
                      <AvatarFallback className="bg-yellow-500/20 text-yellow-500">{getInitials(student.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <span className="font-semibold text-lg group-hover:text-yellow-400 transition-colors">
                        {student.name}
                      </span>
                      <div className="text-sm text-muted-foreground mt-1">{student.studentProfile?.college || 'Student'}</div>
                    </div>
                  </div>
                  {notes && (
                    <div className="hidden md:flex max-w-sm bg-white/5 p-3 rounded-md text-sm text-muted-foreground italic border-l-2 border-yellow-500/50">
                      <MessageSquare className="h-4 w-4 mr-2 shrink-0 mt-0.5" />
                      "{notes}"
                    </div>
                  )}
                </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
