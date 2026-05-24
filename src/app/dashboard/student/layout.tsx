import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import StudentSidebar from '@/components/student/StudentSidebar'

export default async function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user || session.user.role !== 'STUDENT') {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen bg-background">
      <StudentSidebar user={session.user} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
