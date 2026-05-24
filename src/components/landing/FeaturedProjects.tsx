import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Users, Eye, ArrowRight } from 'lucide-react'
import { getProjectTypeColor, formatNumber } from '@/lib/utils'

interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  type: string
  views: number
  screenshots: string[]
  demoUrl?: string | null
  githubUrl?: string | null
  author: { name: string; avatar: string | null; studentProfile?: { college: string | null } | null }
  teamMembers: { user: { name: string; avatar: string | null } }[]
}

export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-wider mb-3">From our community</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Featured{' '}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <Link href="/projects">View all <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-white/20 hover:bg-white/5 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Screenshot */}
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.screenshots[0] || `https://picsum.photos/seed/${project.id}/800/450`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <Badge className={`text-xs ${getProjectTypeColor(project.type)}`}>{project.type}</Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-semibold text-base mb-1.5 group-hover:text-violet-300 transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Author + Stats */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <img
                      src={project.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${project.author.name}`}
                      className="h-6 w-6 rounded-full"
                      alt={project.author.name}
                    />
                    <div>
                      <p className="text-xs font-medium leading-none">{project.author.name}</p>
                      {project.author.studentProfile?.college && (
                        <p className="text-xs text-muted-foreground mt-0.5">{project.author.studentProfile.college}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <span className="flex items-center gap-1 text-xs">
                      <Eye className="h-3 w-3" /> {formatNumber(project.views)}
                    </span>
                    <span className="flex items-center gap-1 text-xs">
                      <Users className="h-3 w-3" /> {project.teamMembers.length}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/projects">View all projects <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
