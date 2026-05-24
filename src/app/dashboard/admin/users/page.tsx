import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import AdminUsersClient from '@/components/admin/AdminUsersClient'

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">User Management</h1>
        <p className="text-muted-foreground mt-1">View and manage all registered users.</p>
      </div>
      <AdminUsersClient initialUsers={users} />
    </div>
  )
}
