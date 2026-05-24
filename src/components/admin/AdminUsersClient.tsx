'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { getInitials, formatDate } from '@/lib/utils'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useRouter } from 'next/navigation'

export default function AdminUsersClient({ initialUsers }: { initialUsers: any[] }) {
  const router = useRouter()
  const [users, setUsers] = useState(initialUsers)
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleStatusChange = async (userId: string, newStatus: string) => {
    setLoadingId(userId)
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (!res.ok) throw new Error('Failed to update status')
      setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u))
      toast.success('User status updated')
      router.refresh()
    } catch {
      toast.error('Failed to update user status')
    } finally {
      setLoadingId(null)
    }
  }

  const handleDelete = async (userId: string) => {
    if (!confirm('Are you sure you want to completely delete this user? This action cannot be undone.')) return
    
    setLoadingId(userId)
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Failed to delete user')
      setUsers(users.filter(u => u.id !== userId))
      toast.success('User permanently deleted')
      router.refresh()
    } catch {
      toast.error('Failed to delete user')
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <Card className="border-white/10 bg-white/[0.02]">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Joined</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-white/5">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar ?? ''} />
                        <AvatarFallback>{getInitials(user.name ?? 'U')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-foreground">{user.name}</div>
                        <div className="text-muted-foreground text-xs">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={
                      user.role === 'ADMIN' ? 'border-rose-500/50 text-rose-400' :
                      user.role === 'RECRUITER' ? 'border-emerald-500/50 text-emerald-400' :
                      'border-violet-500/50 text-violet-400'
                    }>{user.role}</Badge>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-6 py-4">
                    {user.role === 'ADMIN' ? (
                      <Badge className="bg-white/10">Protected</Badge>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Select
                          disabled={loadingId === user.id}
                          defaultValue={user.status}
                          onValueChange={(v) => handleStatusChange(user.id, v)}
                        >
                          <SelectTrigger className="w-[120px] h-8 text-xs border-white/10 bg-white/5">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ACTIVE">Active</SelectItem>
                            <SelectItem value="SUSPENDED">Suspended</SelectItem>
                            <SelectItem value="BANNED">Banned</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-red-400 hover:bg-red-500/10"
                          onClick={() => handleDelete(user.id)}
                          disabled={loadingId === user.id}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">No users found.</div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
