import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MapPin, GraduationCap, Code, Briefcase, FolderOpen, ExternalLink } from 'lucide-react'
import { getInitials, formatNumber } from '@/lib/utils'

interface StudentCardProps {
  student: {
    id: string
    name: string
    avatar: string | null
    studentProfile: {
      bio: string | null
      college: string | null
      year: number | null
      degree: string | null
      skills: string[]
      domain: string[]
      availability: boolean
      github: string | null
      linkedin: string | null
      profileViews: number
      lookingFor: string[]
    } | null
    projects: { id: string; title: string }[]
    _count: { projects: number }
  }
}

export default function StudentCard({ student }: StudentCardProps) {
  const profile = student.studentProfile

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 hover:bg-white/5 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Availability badge */}
      {profile?.availability && (
        <div className="absolute top-4 right-4">
          <span className="flex items-center gap-1 text-xs text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            Available
          </span>
        </div>
      )}

      {/* Avatar + Info */}
      <div className="flex items-start gap-4 mb-4">
        <Link href={`/students/${student.id}`}>
          <Avatar className="h-14 w-14 ring-2 ring-white/10 group-hover:ring-violet-500/30 transition-all">
            <AvatarImage src={student.avatar ?? ''} />
            <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white font-semibold">
              {getInitials(student.name)}
            </AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1 min-w-0">
          <Link href={`/students/${student.id}`} className="font-semibold hover:text-violet-300 transition-colors line-clamp-1">
            {student.name}
          </Link>
          {profile?.college && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
              <GraduationCap className="h-3 w-3" />
              <span className="truncate">{profile.college}</span>
              {profile.year && <span>· Y{profile.year}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Bio */}
      {profile?.bio && (
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {profile.bio}
        </p>
      )}

      {/* Domain badges */}
      {profile?.domain && profile.domain.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {profile.domain.slice(0, 3).map(d => (
            <Badge key={d} variant="outline" className="text-xs border-violet-500/30 text-violet-300 bg-violet-500/10">
              {d}
            </Badge>
          ))}
        </div>
      )}

      {/* Skills */}
      {profile?.skills && profile.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.skills.slice(0, 5).map(skill => (
            <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
              {skill}
            </span>
          ))}
          {profile.skills.length > 5 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
              +{profile.skills.length - 5}
            </span>
          )}
        </div>
      )}

      {/* Looking for */}
      {profile?.lookingFor && profile.lookingFor.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.lookingFor.slice(0, 2).map(l => (
            <span key={l} className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 capitalize">
              {l}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
        <div className="flex items-center gap-2">
          {profile?.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Code className="h-4 w-4" />
            </a>
          )}
          {profile?.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Briefcase className="h-4 w-4" />
            </a>
          )}
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <FolderOpen className="h-3 w-3" /> {student._count.projects}
          </span>
        </div>
        <Button size="sm" variant="outline" asChild className="h-7 text-xs hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300">
          <Link href={`/students/${student.id}`}>
            View Profile <ExternalLink className="ml-1 h-3 w-3" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
