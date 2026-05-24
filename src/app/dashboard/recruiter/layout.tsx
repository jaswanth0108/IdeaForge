import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import RecruiterSidebar from '@/components/recruiter/RecruiterSidebar'

export default async function RecruiterDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user || session.user.role !== 'RECRUITER') {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen bg-background">
      <RecruiterSidebar user={session.user} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
