'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Bookmark } from 'lucide-react'
import { toast } from 'sonner'

export default function SaveProfileButton({ studentId }: { studentId: string }) {
  const { data: session } = useSession()
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!session?.user || session.user.role !== 'RECRUITER') return null

  const toggle = async () => {
    setLoading(true)
    try {
      await fetch('/api/recruiter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: saved ? 'unsave' : 'save',
          targetType: 'PROFILE',
          targetId: studentId,
        }),
      })
      setSaved(!saved)
      toast.success(saved ? 'Removed from saved' : 'Profile saved!')
    } catch {
      toast.error('Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggle}
      disabled={loading}
      className={`flex-1 h-9 text-xs ${saved ? 'border-violet-500/50 bg-violet-500/10 text-violet-300' : ''}`}
    >
      <Bookmark className={`mr-1.5 h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
      {saved ? 'Saved' : 'Save Profile'}
    </Button>
  )
}
