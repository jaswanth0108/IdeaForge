'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatRelativeTime } from '@/lib/utils'
import { Check, CheckCheck, Bell, Eye, Users, Bookmark, Star, ShieldAlert } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

type Notification = {
  id: string
  type: string
  title: string
  message: string
  isRead: boolean
  createdAt: Date
  linkUrl: string | null
}

const ICONS: Record<string, React.ReactNode> = {
  PROFILE_VIEW: <Eye className="h-4 w-4 text-violet-400" />,
  COLLAB_REQUEST: <Users className="h-4 w-4 text-emerald-400" />,
  COLLAB_ACCEPTED: <Check className="h-4 w-4 text-green-400" />,
  COLLAB_REJECTED: <Check className="h-4 w-4 text-red-400" />,
  PROJECT_SAVED: <Bookmark className="h-4 w-4 text-amber-400" />,
  SHORTLISTED: <Star className="h-4 w-4 text-yellow-400" />,
  SYSTEM: <Bell className="h-4 w-4 text-blue-400" />,
  MODERATION_ALERT: <ShieldAlert className="h-4 w-4 text-rose-400" />,
}

export default function NotificationsClient({ initialNotifications }: { initialNotifications: Notification[] }) {
  const router = useRouter()
  const [notifications, setNotifications] = useState(initialNotifications)

  const markAsRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}`, { method: 'PATCH', body: JSON.stringify({ isRead: true }) })
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
      router.refresh()
    } catch {}
  }

  const markAllAsRead = async () => {
    try {
      await fetch('/api/notifications', { method: 'PATCH' })
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
      toast.success('Marked all as read')
      router.refresh()
    } catch {
      toast.error('Failed to mark all as read')
    }
  }

  if (notifications.length === 0) {
    return (
      <div className="text-center py-20 rounded-2xl border border-white/10 bg-white/[0.02]">
        <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h2 className="text-xl font-semibold mb-2">All caught up!</h2>
        <p className="text-muted-foreground">You have no new notifications.</p>
      </div>
    )
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="space-y-4">
      {unreadCount > 0 && (
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-muted-foreground hover:text-foreground">
            <CheckCheck className="mr-2 h-4 w-4" /> Mark all as read
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`p-4 rounded-xl border transition-colors ${
              notification.isRead ? 'border-white/5 bg-white/[0.01]' : 'border-violet-500/30 bg-violet-500/5'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${notification.isRead ? 'bg-white/5' : 'bg-white/10'}`}>
                {ICONS[notification.type] || <Bell className="h-4 w-4 text-muted-foreground" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`text-sm font-semibold ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {notification.title}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatRelativeTime(notification.createdAt)}
                  </span>
                </div>
                <p className={`text-sm mt-1 ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {notification.message}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  {notification.linkUrl && (
                    <Button size="sm" variant="secondary" asChild className="h-8 text-xs">
                      <Link href={notification.linkUrl}>View Details</Link>
                    </Button>
                  )}
                  {!notification.isRead && (
                    <Button size="sm" variant="ghost" onClick={() => markAsRead(notification.id)} className="h-8 text-xs text-muted-foreground hover:text-foreground">
                      Mark as read
                    </Button>
                  )}
                </div>
              </div>
              {!notification.isRead && <div className="h-2 w-2 rounded-full bg-violet-500 mt-2 shrink-0 animate-pulse" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
