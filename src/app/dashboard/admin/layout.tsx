import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Shield, Users, Flag, Activity, LogOut, Zap, Trophy } from 'lucide-react'

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-white/[0.02] flex flex-col hidden lg:flex">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-red-600">
              <Shield className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-rose-400">Admin</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link href="/dashboard/admin" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground">
            <Activity className="h-4 w-4" /> Overview
          </Link>
          <Link href="/dashboard/admin/users" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground">
            <Users className="h-4 w-4" /> Users
          </Link>
          <Link href="/dashboard/admin/moderation" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground">
            <Flag className="h-4 w-4" /> Moderation
          </Link>
          <Link href="/explore/leaderboard" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground">
            <Trophy className="h-4 w-4" /> Leaderboard
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <form action={async () => {
            'use server'
            await require('@/lib/auth').signOut({ redirectTo: '/' })
          }}>
            <Button type="submit" variant="ghost" className="w-full justify-start text-muted-foreground hover:text-red-400 hover:bg-red-500/10">
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </Button>
          </form>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
