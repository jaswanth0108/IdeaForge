import Link from 'next/link'
import { Zap, Code, MessageCircle, Briefcase, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                IdeaForge
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Where student innovators meet opportunity. Showcase your work, form teams, and get discovered.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Code className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <MessageCircle className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Briefcase className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Platform</h3>
            <ul className="space-y-3">
              {[
                { label: 'Explore Talent', href: '/explore' },
                { label: 'Browse Projects', href: '/projects' },
                { label: 'Discover Ideas', href: '/ideas' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Students */}
          <div>
            <h3 className="font-semibold text-sm mb-4">For Students</h3>
            <ul className="space-y-3">
              {[
                { label: 'Create Profile', href: '/register' },
                { label: 'Post a Project', href: '/dashboard/student/projects/new' },
                { label: 'Submit an Idea', href: '/dashboard/student/ideas/new' },
                { label: 'Find Teammates', href: '/explore' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Recruiters */}
          <div>
            <h3 className="font-semibold text-sm mb-4">For Recruiters</h3>
            <ul className="space-y-3">
              {[
                { label: 'Find Talent', href: '/explore' },
                { label: 'Shortlist Candidates', href: '/dashboard/recruiter/shortlist' },
                { label: 'Send Outreach', href: '/dashboard/recruiter/outreach' },
                { label: 'Recruiter Dashboard', href: '/dashboard/recruiter' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 IdeaForge. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for student innovators
          </p>
        </div>
      </div>
    </footer>
  )
}
