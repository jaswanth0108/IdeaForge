import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getInitials, getProjectTypeColor, formatNumber, formatDate } from '@/lib/utils'
import { MapPin, GraduationCap, Code, Briefcase, Globe, Eye, FolderOpen, Lightbulb, Star, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import SaveProfileButton from '@/components/shared/SaveProfileButton'
import ShortlistButton from '@/components/shared/ShortlistButton'
import BackButton from '@/components/shared/BackButton'
import type { Metadata } from 'next'

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params
  const user = await prisma.user.findUnique({ where: { id: resolvedParams.id }, include: { studentProfile: true } })
  if (!user) return { title: 'Student Not Found' }
  return {
    title: `${user.name} — Student Profile`,
    description: user.studentProfile?.bio || `View ${user.name}'s projects and ideas on IdeaForge`,
  }
}

export default async function StudentProfilePage({ params }: Props) {
  const resolvedParams = await params
  const session = await auth()

  const user = await prisma.user.findUnique({
    where: { id: resolvedParams.id, role: 'STUDENT' },
    include: {
      studentProfile: true,
      projects: {
        where: { isPublic: true, moderationStatus: 'APPROVED' },
        include: { teamMembers: { take: 4, include: { user: { select: { name: true, avatar: true } } } } },
        orderBy: { views: 'desc' },
      },
      ideas: {
        where: { isPublic: true, moderationStatus: 'APPROVED' },
        orderBy: { createdAt: 'desc' },
        take: 6,
      },
    },
  })

  if (!user) notFound()

  // Track profile view
  if (session?.user && session.user.id !== resolvedParams.id) {
    await prisma.profileView.upsert({
      where: { viewerId_viewedId: { viewerId: session.user.id, viewedId: resolvedParams.id } },
      create: { viewerId: session.user.id, viewedId: resolvedParams.id },
      update: { viewedAt: new Date() },
    }).catch(() => {})
  }

  const profile = user.studentProfile
  const isRecruiter = session?.user?.role === 'RECRUITER'

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <Card className="border-white/10 bg-white/[0.02] overflow-hidden">
                <div className="h-24 bg-gradient-to-br from-violet-900/50 via-purple-900/50 to-indigo-900/50" />
                <CardContent className="pt-0 px-6 pb-6">
                  <div className="-mt-10 mb-4 flex items-end justify-between">
                    <Avatar className="h-20 w-20 ring-4 ring-background">
                      <AvatarImage src={user.avatar ?? ''} />
                      <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xl font-bold">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    {profile?.availability && (
                      <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                        Available
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl font-bold mb-1">{user.name}</h1>

                  {profile?.college && (
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1">
                      <GraduationCap className="h-4 w-4" />
                      {profile.college}
                      {profile.year && <span>· Year {profile.year}</span>}
                    </div>
                  )}
                  {profile?.location && (
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4" />
                      {profile.location}
                    </div>
                  )}

                  {profile?.bio && (
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{profile.bio}</p>
                  )}

                  {/* Social Links */}
                  <div className="flex gap-3 mb-4">
                    {profile?.github && (
                      <a href={profile.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                        <Code className="h-3.5 w-3.5" /> GitHub
                      </a>
                    )}
                    {profile?.linkedin && (
                      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                        <Briefcase className="h-3.5 w-3.5" /> LinkedIn
                      </a>
                    )}
                    {profile?.portfolio && (
                      <a href={profile.portfolio} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                        <Globe className="h-3.5 w-3.5" /> Portfolio
                      </a>
                    )}
                  </div>

                  {/* Recruiter Actions */}
                  {isRecruiter && (
                    <div className="flex gap-2 mt-4">
                      <SaveProfileButton studentId={resolvedParams.id} />
                      <ShortlistButton studentId={resolvedParams.id} studentName={user.name} />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Stats */}
              <Card className="border-white/10 bg-white/[0.02]">
                <CardContent className="p-5 grid grid-cols-3 gap-4 text-center">
                  {[
                    { label: 'Projects', value: user.projects.length, icon: FolderOpen },
                    { label: 'Ideas', value: user.ideas.length, icon: Lightbulb },
                    { label: 'Views', value: formatNumber(profile?.profileViews ?? 0), icon: Eye },
                  ].map(s => {
                    const Icon = s.icon
                    return (
                      <div key={s.label}>
                        <div className="text-2xl font-bold text-violet-400">{s.value}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Skills */}
              {profile?.skills && profile.skills.length > 0 && (
                <Card className="border-white/10 bg-white/[0.02]">
                  <CardHeader className="pb-3"><CardTitle className="text-base">Skills</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Domain */}
              {profile?.domain && profile.domain.length > 0 && (
                <Card className="border-white/10 bg-white/[0.02]">
                  <CardHeader className="pb-3"><CardTitle className="text-base">Focus Areas</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profile.domain.map(d => (
                        <Badge key={d} variant="outline" className="text-xs border-violet-500/30 text-violet-300 bg-violet-500/10">{d}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Looking For */}
              {profile?.lookingFor && profile.lookingFor.length > 0 && (
                <Card className="border-white/10 bg-white/[0.02]">
                  <CardHeader className="pb-3"><CardTitle className="text-base">Looking For</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profile.lookingFor.map(l => (
                        <Badge key={l} className="text-xs bg-emerald-500/20 text-emerald-300 border-emerald-500/30 capitalize">{l}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </aside>

            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Projects */}
              <section>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FolderOpen className="h-5 w-5 text-violet-400" />
                  Projects ({user.projects.length})
                </h2>
                {user.projects.length === 0 ? (
                  <div className="text-center py-12 rounded-2xl border border-white/10 bg-white/[0.02]">
                    <p className="text-muted-foreground">No public projects yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {user.projects.map(project => (
                      <Link key={project.id} href={`/projects/${project.id}`}
                        className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 hover:bg-white/5 transition-all duration-300">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <h3 className="font-semibold text-sm leading-tight group-hover:text-violet-300 transition-colors">{project.title}</h3>
                          <div className="flex flex-col items-end gap-1.5 shrink-0">
                            <Badge className={`text-[10px] px-1.5 py-0 ${getProjectTypeColor(project.type)}`}>{project.type}</Badge>
                            {project.adminRating && (
                              <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0">
                                ⭐ {project.adminRating}/100
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {project.techStack.slice(0, 4).map(t => (
                            <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">{t}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {formatNumber(project.views)}</span>
                          <span>{project.teamMembers.length} members</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {/* Ideas */}
              {user.ideas.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-amber-400" />
                    Ideas ({user.ideas.length})
                  </h2>
                  <div className="space-y-3">
                    {user.ideas.map(idea => (
                      <Link key={idea.id} href={`/ideas/${idea.id}`}
                        className="group flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/5 transition-all">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm group-hover:text-amber-300 transition-colors mb-1">{idea.title}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2">{idea.problem}</p>
                          {idea.collaborationNeeds.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {idea.collaborationNeeds.slice(0, 2).map(n => (
                                <span key={n} className="text-xs px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300">{n}</span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0">{idea.stage}</Badge>
                          {idea.adminRating && (
                            <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0">
                              ⭐ {idea.adminRating}/100
                            </Badge>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
