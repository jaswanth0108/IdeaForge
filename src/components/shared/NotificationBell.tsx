'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Bell } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { formatRelativeTime, cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function NotificationBell() {
  const { data: session } = useSession()
  const qc = useQueryClient()

  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const res = await fetch('/api/notifications')
      return res.json()
    },
    enabled: !!session?.user,
    refetchInterval: 30000,
  })

  const markAllRead = useMutation({
    mutationFn: async () => {
      await fetch('/api/notifications', { method: 'PATCH' })
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['notifications'] })
    },
  })

  const unreadCount = data?.unreadCount ?? 0
  const notifications = data?.notifications ?? []

  return (
    <Popover>
      <PopoverTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative h-9 w-9")}>
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 border-white/10 bg-background/95 backdrop-blur" align="end">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="font-semibold text-sm">Notifications</h3>
          {unreadCount > 0 && (
            <button
              onClick={() => markAllRead.mutate()}
              className="text-xs text-violet-400 hover:text-violet-300"
            >
              Mark all read
            </button>
          )}
        </div>
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-30" />
              No notifications yet
            </div>
          ) : (
            notifications.slice(0, 10).map((notif: any) => (
              <div
                key={notif.id}
                className={`p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors ${!notif.isRead ? 'bg-violet-500/5' : ''}`}
              >
                <div className="flex items-start gap-2">
                  {!notif.isRead && (
                    <div className="h-2 w-2 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-snug">{notif.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notif.body}</p>
                    <p className="text-xs text-muted-foreground mt-1">{formatRelativeTime(notif.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {notifications.length > 10 && (
          <div className="p-3 border-t border-white/10 text-center">
            <a href="/dashboard/student/notifications" className="text-xs text-violet-400 hover:text-violet-300">
              View all notifications
            </a>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
