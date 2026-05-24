'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Check, X, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function CollabRequestActions({ requestId }: { requestId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState<'accept' | 'reject' | null>(null)

  const handleAction = async (action: 'accept' | 'reject') => {
    setLoading(action)
    try {
      const res = await fetch(`/api/collaboration/${requestId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: action === 'accept' ? 'ACCEPTED' : 'REJECTED' }),
      })
      if (!res.ok) throw new Error('Failed to process request')
      toast.success(action === 'accept' ? 'Request accepted!' : 'Request declined')
      router.refresh()
    } catch {
      toast.error('Something went wrong')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="flex gap-2">
      <Button size="sm" onClick={() => handleAction('accept')} disabled={!!loading} className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs">
        {loading === 'accept' ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <Check className="h-3 w-3 mr-1" />}
        Accept
      </Button>
      <Button size="sm" variant="outline" onClick={() => handleAction('reject')} disabled={!!loading} className="h-8 text-xs hover:text-red-400 hover:bg-red-500/10">
        {loading === 'reject' ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <X className="h-3 w-3 mr-1" />}
        Decline
      </Button>
    </div>
  )
}
