import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bookmark } from 'lucide-react'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export default async function RecruiterSavedPage() {
  const session = await auth()
  const userId = session!.user.id

  const saves = await prisma.recruiterSave.findMany({
    where: { recruiterId: userId },
    orderBy: { savedAt: 'desc' },
    include: { project: true },
  })

  const profileIds = saves.filter(s => s.targetType === 'PROFILE').map(s => s.targetId)
  const savedProfiles = profileIds.length > 0 ? await prisma.user.findMany({
    where: { id: { in: profileIds } },
    include: { studentProfile: true },
  }) : []

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Saved Profiles</h1>
        <p className="text-muted-foreground mt-1">Manage profiles you have bookmarked.</p>
      </div>

      {saves.length === 0 ? (
        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bookmark className="h-5 w-5" /> Bookmarked Talent</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">You haven't saved any profiles yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProfiles.map(user => (
            <Link href={`/students/${user.id}`} key={user.id} className="block group h-full">
              <Card className="h-full border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/5 transition-all overflow-hidden flex flex-col">
                <CardContent className="p-6 flex flex-col items-center text-center flex-1">
                <Avatar className="h-20 w-20 mb-4 ring-2 ring-white/10 group-hover:ring-violet-500/50 transition-colors">
                  <AvatarImage src={user.avatar ?? ''} />
                  <AvatarFallback className="text-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="font-semibold text-lg group-hover:text-violet-400 transition-colors mb-1">
                  {user.name}
                </span>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {user.studentProfile?.bio || 'No bio provided'}
                </p>
                <div className="mt-auto flex flex-wrap justify-center gap-2">
                  {user.studentProfile?.skills.slice(0, 3).map(skill => (
                    <Badge key={skill} variant="secondary" className="bg-white/5">{skill}</Badge>
                  ))}
                  {user.studentProfile?.skills && user.studentProfile.skills.length > 3 && (
                    <Badge variant="secondary" className="bg-white/5">+{user.studentProfile.skills.length - 3}</Badge>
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
