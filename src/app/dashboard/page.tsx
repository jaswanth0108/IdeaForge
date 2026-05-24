import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function DashboardRedirectPage() {
  const session = await auth()

  if (!session?.user) redirect('/login')

  if (session.user.role === 'ADMIN') redirect('/dashboard/admin')
  if (session.user.role === 'RECRUITER') redirect('/dashboard/recruiter')
  redirect('/dashboard/student')
}
