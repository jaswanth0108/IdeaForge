'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Button, buttonVariants } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Zap, Menu, Bell, LayoutDashboard, User, LogOut, Search, Lightbulb, Trophy, Info } from 'lucide-react'
import { getInitials, cn } from '@/lib/utils'
import NotificationBell from '@/components/shared/NotificationBell'

export default function Navbar() {
  const { data: session } = useSession()
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const getDashboardHref = () => {
    if (!session?.user) return '/login'
    if (session.user.role === 'ADMIN') return '/dashboard/admin'
    if (session.user.role === 'RECRUITER') return '/dashboard/recruiter'
    return '/dashboard/student'
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              IdeaForge
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {pathname === '/' && (
              <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
                <Info className="h-4 w-4" /> How it works
              </Link>
            )}
            <Link href="/explore" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
              <Search className="h-4 w-4" /> Explore Talent
            </Link>
            {session?.user?.role !== 'RECRUITER' && (
              <>
                <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
                  <Zap className="h-4 w-4" /> Projects
                </Link>
                <Link href="/ideas" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
                  <Lightbulb className="h-4 w-4" /> Ideas
                </Link>
              </>
            )}
            <Link href="/explore/leaderboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
              <Trophy className="h-4 w-4" /> Leaderboard
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {session?.user ? (
              <>
                <NotificationBell />
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "relative h-9 w-9 rounded-full p-0")}>
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={session.user.image ?? ''} alt={session.user.name ?? ''} />
                      <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs font-semibold">
                        {getInitials(session.user.name ?? 'U')}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium leading-none">{session.user.name}</p>
                          <p className="text-xs leading-none text-muted-foreground">{session.user.email}</p>
                        </div>
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem render={<Link href={getDashboardHref()} className="flex items-center" />}>
                      <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                    </DropdownMenuItem>
                    {session.user.role === 'STUDENT' && (
                      <DropdownMenuItem render={<Link href="/dashboard/student/profile" className="flex items-center" />}>
                        <User className="mr-2 h-4 w-4" /> Profile
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-red-600 dark:text-red-400 cursor-pointer"
                      onClick={() => signOut({ callbackUrl: '/' })}
                    >
                      <LogOut className="mr-2 h-4 w-4" /> Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="hidden md:flex">
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button size="sm" asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0">
                  <Link href="/register">Get Started</Link>
                </Button>
              </>
            )}

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger className="md:hidden p-2 rounded-md hover:bg-white/10 transition-colors">
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-4 mt-8">
                  {pathname === '/' && (
                    <Link href="#how-it-works" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-medium py-2 border-b">
                      <Info className="h-4 w-4" /> How it works
                    </Link>
                  )}
                  <Link href="/explore" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-medium py-2 border-b">
                    <Search className="h-4 w-4" /> Explore Talent
                  </Link>
                  {session?.user?.role !== 'RECRUITER' && (
                    <>
                      <Link href="/projects" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-medium py-2 border-b">
                        <Zap className="h-4 w-4" /> Projects
                      </Link>
                      <Link href="/ideas" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-medium py-2 border-b">
                        <Lightbulb className="h-4 w-4" /> Ideas
                      </Link>
                    </>
                  )}
                  <Link href="/explore/leaderboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-medium py-2 border-b">
                    <Trophy className="h-4 w-4" /> Leaderboard
                  </Link>
                  {!session?.user && (
                    <div className="flex flex-col gap-2 mt-4">
                      <Button variant="outline" asChild><Link href="/login">Sign in</Link></Button>
                      <Button asChild><Link href="/register">Get Started</Link></Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
