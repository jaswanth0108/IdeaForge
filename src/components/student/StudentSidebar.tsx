'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn, getInitials } from '@/lib/utils'
import {
  LayoutDashboard, User, FolderOpen, Lightbulb, Users, Bell, LogOut, Zap, ChevronRight, Trophy
} from 'lucide-react'

const navItems = [
  { href: '/dashboard/student', icon: LayoutDashboard, label: 'Overview' },
  { href: '/dashboard/student/profile', icon: User, label: 'Profile' },
  { href: '/dashboard/student/projects', icon: FolderOpen, label: 'Projects' },
  { href: '/dashboard/student/ideas', icon: Lightbulb, label: 'Ideas' },
  { href: '/dashboard/student/teams', icon: Users, label: 'Teams' },
  { href: '/explore/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { href: '/dashboard/student/notifications', icon: Bell, label: 'Notifications' },
]

export default function StudentSidebar({ user }: { user: any }) {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-white/10 bg-white/[0.02] min-h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
            <Zap className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">IdeaForge</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href ||
            (item.href !== '/dashboard/student' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20'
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

      {/* User */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.image ?? ''} />
            <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs">
              {getInitials(user.name ?? 'U')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-muted-foreground hover:text-red-400 hover:bg-red-500/10"
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </Button>
      </div>
    </aside>
  )
}
