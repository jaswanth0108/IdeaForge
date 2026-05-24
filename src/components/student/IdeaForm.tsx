'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ideaSchema, type IdeaInput } from '@/lib/validations'
import { toast } from 'sonner'
import { Plus, X, Loader2 } from 'lucide-react'

const NEEDS_OPTIONS = ['Frontend Developer', 'Backend Developer', 'UI/UX Designer', 'Mobile Developer', 'Data Scientist', 'Marketing', 'Business Development', 'Co-founder']

interface IdeaFormProps { idea?: Partial<IdeaInput> & { id?: string }; isEdit?: boolean }

export default function IdeaForm({ idea, isEdit = false }: IdeaFormProps) {
  const router = useRouter()
  const [needs, setNeeds] = useState<string[]>(idea?.collaborationNeeds ?? [])
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<IdeaInput>({
    resolver: zodResolver(ideaSchema),
    defaultValues: {
      title: idea?.title ?? '',
      problem: idea?.problem ?? '',
      solution: idea?.solution ?? '',
      targetUsers: idea?.targetUsers ?? '',
      stage: idea?.stage ?? 'CONCEPT',
      status: idea?.status ?? 'OPEN',
      isPublic: idea?.isPublic ?? true,
    },
  })

  const toggleNeed = (n: string) => setNeeds(prev => prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n])

  const onSubmit = async (data: IdeaInput) => {
    setLoading(true)
    try {
      const url = isEdit && idea?.id ? `/api/ideas/${idea.id}` : '/api/ideas'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, collaborationNeeds: needs }) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(isEdit ? 'Idea updated!' : 'Idea created!')
      router.push('/dashboard/student/ideas')
      router.refresh()
    } catch (err: any) { toast.error(err.message || 'Something went wrong') } finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Idea Overview</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Title *</Label><Input {...register('title')} placeholder="e.g. AI-powered Study Planner" />{errors.title && <p className="text-xs text-red-400">{errors.title.message}</p>}</div>
          <div className="space-y-2"><Label>The Problem *</Label><Textarea {...register('problem')} placeholder="What problem are you solving?" rows={3} className="resize-none" />{errors.problem && <p className="text-xs text-red-400">{errors.problem.message}</p>}</div>
          <div className="space-y-2"><Label>The Solution *</Label><Textarea {...register('solution')} placeholder="How does your idea solve it?" rows={4} className="resize-none" />{errors.solution && <p className="text-xs text-red-400">{errors.solution.message}</p>}</div>
          <div className="space-y-2"><Label>Target Users *</Label><Input {...register('targetUsers')} placeholder="e.g. College students, freelancers" />{errors.targetUsers && <p className="text-xs text-red-400">{errors.targetUsers.message}</p>}</div>
        </CardContent>
      </Card>
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Current State</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Stage</Label>
            <Select defaultValue={idea?.stage || 'CONCEPT'} onValueChange={v => setValue('stage', v as any)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{['CONCEPT','RESEARCH','PROTOTYPE','MVP','SCALING'].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Status</Label>
            <Select defaultValue={idea?.status || 'OPEN'} onValueChange={v => setValue('status', v as any)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="OPEN">Looking for Team</SelectItem><SelectItem value="IN_PROGRESS">In Progress</SelectItem><SelectItem value="COMPLETED">Completed</SelectItem><SelectItem value="ABANDONED">Abandoned</SelectItem></SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Collaboration Needs</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {NEEDS_OPTIONS.map(n => (
              <button key={n} type="button" onClick={() => toggleNeed(n)} className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${needs.includes(n) ? 'border-amber-500 bg-amber-500/20 text-amber-300' : 'border-white/10 hover:border-white/20 text-muted-foreground'}`}>{n}</button>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="border-white/10 bg-white/[0.02]"><CardContent className="pt-6"><div className="flex items-center gap-3"><Switch id="isPublic" defaultChecked={idea?.isPublic ?? true} onCheckedChange={v => setValue('isPublic', v)} /><div><Label htmlFor="isPublic" className="cursor-pointer">Make idea public</Label><p className="text-xs text-muted-foreground">Public ideas appear in the Explore page and your profile</p></div></div></CardContent></Card>
      <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0">
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />{isEdit ? 'Updating...' : 'Publishing...'}</> : isEdit ? 'Update Idea' : 'Publish Idea'}
      </Button>
    </form>
  )
}
