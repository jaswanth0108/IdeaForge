import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import NotificationsClient from '@/components/shared/NotificationsClient'

export default async function NotificationsPage() {
  const session = await auth()
  
  const notifications = await prisma.notification.findMany({
    where: { userId: session!.user.id },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Notifications</h1>
        <p className="text-muted-foreground mt-1">Stay updated with your activities</p>
      </div>
      
      <NotificationsClient initialNotifications={notifications} />
    </div>
  )
}
