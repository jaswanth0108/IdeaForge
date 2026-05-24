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
import { projectSchema, type ProjectInput } from '@/lib/validations'
import { toast } from 'sonner'
import { Plus, X, Loader2 } from 'lucide-react'

const TECH_SUGGESTIONS = [
  'React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'JavaScript',
  'Go', 'Rust', 'Java', 'Flutter', 'Swift', 'Docker', 'Kubernetes',
  'AWS', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'Solidity',
  'TensorFlow', 'PyTorch', 'FastAPI',
]

interface ProjectFormProps {
  project?: Partial<ProjectInput> & { id?: string }
  isEdit?: boolean
}

export default function ProjectForm({ project, isEdit = false }: ProjectFormProps) {
  const router = useRouter()
  const [techStack, setTechStack] = useState<string[]>(project?.techStack ?? [])
  const [techInput, setTechInput] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project?.title ?? '',
      description: project?.description ?? '',
      githubUrl: project?.githubUrl ?? '',
      demoUrl: project?.demoUrl ?? '',
      type: project?.type ?? 'PERSONAL',
      isPublic: project?.isPublic ?? true,
      status: project?.status ?? 'active',
    },
  })

  const addTech = (tech: string) => {
    const t = tech.trim()
    if (t && !techStack.includes(t)) setTechStack([...techStack, t])
    setTechInput('')
  }

  const onSubmit = async (data: ProjectInput) => {
    if (techStack.length === 0) { toast.error('Add at least one technology'); return }
    setLoading(true)
    try {
      const url = isEdit && project?.id ? `/api/projects/${project.id}` : '/api/projects'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, techStack }),
      })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(isEdit ? 'Project updated!' : 'Project created!')
      router.push('/dashboard/student/projects')
      router.refresh()
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Project Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Project Title *</Label>
            <Input {...register('title')} placeholder="e.g. EduSync" />
            {errors.title && <p className="text-xs text-red-400">{errors.title.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Description *</Label>
            <Textarea {...register('description')} placeholder="Describe your project..." rows={5} className="resize-none" />
            {errors.description && <p className="text-xs text-red-400">{errors.description.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Project Type</Label>
              <Select defaultValue={project?.type || 'PERSONAL'} onValueChange={v => setValue('type', v as any)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {['PERSONAL', 'TEAM', 'HACKATHON', 'RESEARCH', 'OPEN_SOURCE', 'INTERNSHIP'].map(t => (
                    <SelectItem key={t} value={t}>{t.replace('_', ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={project?.status || 'active'} onValueChange={v => setValue('status', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Tech Stack *</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={techInput}
              onChange={e => setTechInput(e.target.value)}
              placeholder="Add technology..."
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTech(techInput) } }}
            />
            <Button type="button" variant="outline" onClick={() => addTech(techInput)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {techStack.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {techStack.map(t => (
                <Badge key={t} variant="secondary" className="gap-1 pr-1">
                  {t}
                  <button
                    type="button"
                    onClick={() => setTechStack(techStack.filter(x => x !== t))}
                    className="ml-1 hover:text-red-400"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
          <div>
            <p className="text-xs text-muted-foreground mb-2">Quick add:</p>
            <div className="flex flex-wrap gap-1.5">
              {TECH_SUGGESTIONS.filter(t => !techStack.includes(t)).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => addTech(t)}
                  className="text-xs px-2 py-1 rounded-full border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/10 transition-colors"
                >
                  + {t}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Links</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>GitHub Repository</Label>
            <Input {...register('githubUrl')} placeholder="https://github.com/username/project" />
            {errors.githubUrl && <p className="text-xs text-red-400">{errors.githubUrl.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Live Demo URL</Label>
            <Input {...register('demoUrl')} placeholder="https://myproject.vercel.app" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/[0.02]">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <Switch
              id="isPublic"
              checked={watch('isPublic')}
              onCheckedChange={v => setValue('isPublic', v)}
            />
            <div>
              <Label htmlFor="isPublic" className="cursor-pointer">Make project public</Label>
              <p className="text-xs text-muted-foreground">Public projects appear in search results</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0"
      >
        {loading
          ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />{isEdit ? 'Updating...' : 'Creating...'}</>
          : isEdit ? 'Update Project' : 'Create Project'
        }
      </Button>
    </form>
  )
}
