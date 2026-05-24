'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { studentProfileSchema, type StudentProfileInput } from '@/lib/validations'
import { toast } from 'sonner'
import { Plus, X, Loader2 } from 'lucide-react'

const SKILL_SUGGESTIONS = ['React', 'Node.js', 'Python', 'TypeScript', 'Java', 'Go', 'Flutter', 'Swift', 'Kotlin', 'Docker', 'AWS', 'PostgreSQL', 'MongoDB', 'GraphQL', 'Next.js', 'TensorFlow', 'PyTorch', 'Solidity', 'C++', 'Rust']
const DOMAIN_OPTIONS = ['Full Stack', 'Frontend', 'Backend', 'Mobile', 'ML/AI', 'Data Science', 'DevOps', 'Cloud', 'Blockchain', 'Web3', 'Cybersecurity', 'IoT', 'Game Dev', 'Research', 'UI/UX', 'Embedded']
const LOOKING_FOR_OPTIONS = ['internship', 'full-time', 'part-time', 'freelance', 'collaboration', 'research', 'PhD']

export default function StudentProfileForm({ user }: { user: any }) {
  const router = useRouter()
  const profile = user?.studentProfile
  const [skills, setSkills] = useState<string[]>(profile?.skills ?? [])
  const [domains, setDomains] = useState<string[]>(profile?.domain ?? [])
  const [lookingFor, setLookingFor] = useState<string[]>(profile?.lookingFor ?? [])
  const [skillInput, setSkillInput] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<StudentProfileInput>({
    resolver: zodResolver(studentProfileSchema),
    defaultValues: {
      bio: profile?.bio ?? '',
      college: profile?.college ?? '',
      degree: profile?.degree ?? '',
      year: profile?.year ?? undefined,
      github: profile?.github ?? '',
      linkedin: profile?.linkedin ?? '',
      portfolio: profile?.portfolio ?? '',
      location: profile?.location ?? '',
      availability: profile?.availability ?? true,
    },
  })

  const addSkill = (skill: string) => {
    const s = skill.trim()
    if (s && !skills.includes(s)) setSkills([...skills, s])
    setSkillInput('')
  }

  const removeSkill = (skill: string) => setSkills(skills.filter(s => s !== skill))

  const toggleDomain = (d: string) => setDomains(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])
  const toggleLookingFor = (l: string) => setLookingFor(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l])

  const onSubmit = async (data: StudentProfileInput) => {
    setLoading(true)
    try {
      const res = await fetch('/api/profile/student', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, skills, domain: domains, lookingFor, name: user.name }),
      })

      if (!res.ok) throw new Error('Failed to update profile')
      toast.success('Profile updated successfully!')
      router.refresh()
    } catch (err) {
      toast.error('Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Info */}
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Basic Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>College / University</Label>
              <Input {...register('college')} placeholder="IIT Bombay" />
            </div>
            <div className="space-y-2">
              <Label>Degree</Label>
              <Input {...register('degree')} placeholder="B.Tech Computer Science" />
            </div>
            <div className="space-y-2">
              <Label>Year of Study</Label>
              <Input type="number" {...register('year')} placeholder="3" min={1} max={6} />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input {...register('location')} placeholder="Mumbai, India" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Bio</Label>
            <Textarea {...register('bio')} placeholder="Tell recruiters and collaborators about yourself..." rows={3} className="resize-none" />
            {errors.bio && <p className="text-xs text-red-400">{errors.bio.message}</p>}
          </div>
          <div className="flex items-center gap-3">
            <Switch
              id="availability"
              checked={watch('availability')}
              onCheckedChange={(v) => setValue('availability', v)}
            />
            <Label htmlFor="availability" className="cursor-pointer">Available for opportunities</Label>
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              placeholder="Add a skill..."
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput) } }}
            />
            <Button type="button" variant="outline" onClick={() => addSkill(skillInput)}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map(s => (
              <Badge key={s} variant="secondary" className="gap-1 pr-1">
                {s}
                <button type="button" onClick={() => removeSkill(s)} className="ml-1 hover:text-red-400"><X className="h-3 w-3" /></button>
              </Badge>
            ))}
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-2">Quick add:</p>
            <div className="flex flex-wrap gap-1.5">
              {SKILL_SUGGESTIONS.filter(s => !skills.includes(s)).map(s => (
                <button key={s} type="button" onClick={() => addSkill(s)}
                  className="text-xs px-2 py-1 rounded-full border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/10 transition-colors">
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Domain */}
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Domain & Focus Areas</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {DOMAIN_OPTIONS.map(d => (
              <button key={d} type="button" onClick={() => toggleDomain(d)}
                className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                  domains.includes(d)
                    ? 'border-violet-500 bg-violet-500/20 text-violet-300'
                    : 'border-white/10 hover:border-white/20 text-muted-foreground'
                }`}>
                {d}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Looking For */}
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Looking For</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {LOOKING_FOR_OPTIONS.map(l => (
              <button key={l} type="button" onClick={() => toggleLookingFor(l)}
                className={`text-sm px-3 py-1.5 rounded-full border capitalize transition-colors ${
                  lookingFor.includes(l)
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 hover:border-white/20 text-muted-foreground'
                }`}>
                {l}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Links */}
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader><CardTitle>Links</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>GitHub</Label>
            <Input {...register('github')} placeholder="https://github.com/username" />
            {errors.github && <p className="text-xs text-red-400">{errors.github.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>LinkedIn</Label>
            <Input {...register('linkedin')} placeholder="https://linkedin.com/in/username" />
          </div>
          <div className="space-y-2">
            <Label>Portfolio</Label>
            <Input {...register('portfolio')} placeholder="https://yourportfolio.com" />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0">
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : 'Save Profile'}
      </Button>
    </form>
  )
}
