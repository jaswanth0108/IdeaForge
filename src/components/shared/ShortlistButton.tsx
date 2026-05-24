'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { CheckSquare } from 'lucide-react'
import { toast } from 'sonner'

export default function ShortlistButton({ studentId, studentName }: { studentId: string, studentName: string }) {
  const { data: session } = useSession()
  const [shortlisted, setShortlisted] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!session?.user || session.user.role !== 'RECRUITER') return null

  const toggle = async () => {
    setLoading(true)
    try {
      await fetch('/api/recruiter/shortlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      })
      setShortlisted(!shortlisted)
      toast.success(shortlisted ? `Removed ${studentName} from shortlist` : `Added ${studentName} to shortlist`)
    } catch {
      toast.error('Failed to update shortlist')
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
      className={`flex-1 h-9 text-xs ${shortlisted ? 'border-amber-500/50 bg-amber-500/10 text-amber-300' : ''}`}
    >
      <CheckSquare className="mr-1.5 h-3.5 w-3.5" />
      {shortlisted ? 'Shortlisted' : 'Shortlist'}
    </Button>
  )
}
