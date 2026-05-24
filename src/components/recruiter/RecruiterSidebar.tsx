'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn, getInitials } from '@/lib/utils'
import { LayoutDashboard, Search, Bookmark, Star, Send, LogOut, Zap, ChevronRight, Trophy } from 'lucide-react'

const navItems = [
  { href: '/dashboard/recruiter', icon: LayoutDashboard, label: 'Overview' },
  { href: '/dashboard/recruiter/search', icon: Search, label: 'Search Talent' },
  { href: '/dashboard/recruiter/saved', icon: Bookmark, label: 'Saved Profiles' },
  { href: '/dashboard/recruiter/shortlist', icon: Star, label: 'Shortlisted' },
  { href: '/explore/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { href: '/dashboard/recruiter/outreach', icon: Send, label: 'Outreach History' },
]

export default function RecruiterSidebar({ user }: { user: any }) {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-white/10 bg-white/[0.02] min-h-screen sticky top-0">
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600">
            <Zap className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-blue-400">Recruiter Portal</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== '/dashboard/recruiter' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-blue-500/15 text-blue-300 border border-blue-500/20'
                  : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
              {isActive && <ChevronRight className="ml-auto h-3 w-3" />}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.image ?? ''} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white text-xs">
              {getInitials(user.name ?? 'R')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-red-400 hover:bg-red-500/10" onClick={() => signOut({ callbackUrl: '/' })}>
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    </aside>
  )
}
