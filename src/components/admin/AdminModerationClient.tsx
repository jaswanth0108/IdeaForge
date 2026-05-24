'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

function RateDialog({ item, type, onRate }: { item: any, type: 'projects' | 'ideas', onRate: (id: string, rating: number, feedback: string) => void }) {
  const [rating, setRating] = useState(item.adminRating?.toString() || '')
  const [feedback, setFeedback] = useState(item.adminFeedback || '')
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/${type}/${item.id}/rate`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: parseFloat(rating), feedback }),
      })
      if (!res.ok) throw new Error('Failed to save rating')
      onRate(item.id, parseFloat(rating), feedback)
      toast.success('Rating saved!')
      setOpen(false)
    } catch {
      toast.error('Failed to save rating')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" variant="outline" />}>
        Rate
      </DialogTrigger>
      <DialogContent className="border-white/10 bg-[#0a0a0a]">
        <DialogHeader>
          <DialogTitle>Rate {type === 'projects' ? 'Project' : 'Idea'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Rating (0-100)</Label>
            <Input type="number" min="0" max="100" required value={rating} onChange={e => setRating(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Admin Feedback</Label>
            <Textarea placeholder="Constructive feedback..." value={feedback} onChange={e => setFeedback(e.target.value)} />
          </div>
          <Button type="submit" disabled={loading} className="w-full">Save Rating</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default function AdminModerationClient({ initialProjects, initialIdeas }: { initialProjects: any[], initialIdeas: any[] }) {
  const [tab, setTab] = useState<'projects' | 'ideas'>('projects')
  const [projects, setProjects] = useState(initialProjects)
  const [ideas, setIdeas] = useState(initialIdeas)

  const handleRateProject = (id: string, rating: number, feedback: string) => {
    setProjects(projects.map(p => p.id === id ? { ...p, adminRating: rating, adminFeedback: feedback } : p))
  }
  
  const handleRateIdea = (id: string, rating: number, feedback: string) => {
    setIdeas(ideas.map(i => i.id === id ? { ...i, adminRating: rating, adminFeedback: feedback } : i))
  }

  const items = tab === 'projects' ? projects : ideas

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button variant={tab === 'projects' ? 'default' : 'outline'} onClick={() => setTab('projects')}>Projects</Button>
        <Button variant={tab === 'ideas' ? 'default' : 'outline'} onClick={() => setTab('ideas')}>Ideas</Button>
      </div>

      <Card className="border-white/10 bg-white/[0.02]">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Title</th>
                  <th className="px-6 py-4 font-medium">Author</th>
                  <th className="px-6 py-4 font-medium">Rating</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {items.map(item => (
                  <tr key={item.id} className="hover:bg-white/5">
                    <td className="px-6 py-4 font-medium text-foreground">
                      <div className="flex items-center gap-2">
                        {item.title}
                        <Link href={`/${tab}/${item.id}`} target="_blank" className="text-muted-foreground hover:text-white">
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{item.author.name}</td>
                    <td className="px-6 py-4">
                      {item.adminRating !== null ? (
                        <Badge className="bg-emerald-500/20 text-emerald-400">{item.adminRating} / 100</Badge>
                      ) : (
                        <span className="text-muted-foreground text-xs">Unrated</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <RateDialog item={item} type={tab} onRate={tab === 'projects' ? handleRateProject : handleRateIdea} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {items.length === 0 && <div className="text-center py-8 text-muted-foreground">No {tab} found.</div>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
