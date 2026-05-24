'use client'

import { useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import StudentCard from '@/components/shared/StudentCard'
import { Input } from '@/components/ui/input'
import { Button, buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const DOMAIN_OPTIONS = ['Full Stack', 'Frontend', 'Backend', 'Mobile', 'ML/AI', 'Data Science', 'DevOps', 'Cloud', 'Blockchain', 'Web3', 'Cybersecurity', 'IoT', 'Game Dev', 'Research', 'UI/UX', 'Embedded']
const SKILL_OPTIONS = ['React', 'Node.js', 'Python', 'TypeScript', 'Go', 'Flutter', 'Swift', 'Docker', 'AWS', 'TensorFlow', 'Solidity', 'Java', 'C++', 'PostgreSQL', 'MongoDB']

interface Props {
  initialStudents: any[]
  total: number
  currentPage: number
  initialFilters: { query?: string; skills: string[]; domain: string[]; college?: string; availability?: boolean }
}

export default function ExploreClient({ initialStudents, total, currentPage, initialFilters }: Props) {
  const router = useRouter()
  const [query, setQuery] = useState(initialFilters.query || '')
  const [skills, setSkills] = useState<string[]>(initialFilters.skills)
  const [domains, setDomains] = useState<string[]>(initialFilters.domain)
  const [college, setCollege] = useState(initialFilters.college || '')
  const [availability, setAvailability] = useState(initialFilters.availability || false)

  const applyFilters = useCallback((page = 1) => {
    const params = new URLSearchParams()
    if (query) params.set('query', query)
    skills.forEach(s => params.append('skills', s))
    domains.forEach(d => params.append('domain', d))
    if (college) params.set('college', college)
    if (availability) params.set('availability', 'true')
    if (page > 1) params.set('page', String(page))
    router.push(`/explore?${params.toString()}`)
  }, [query, skills, domains, college, availability, router])

  const toggleSkill = (s: string) => setSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  const toggleDomain = (d: string) => setDomains(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])
  const clearFilters = () => { setQuery(''); setSkills([]); setDomains([]); setCollege(''); setAvailability(false); router.push('/explore') }

  const totalPages = Math.ceil(total / 12)
  const hasActiveFilters = query || skills.length > 0 || domains.length > 0 || college || availability

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Availability */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Availability</h3>
        <button
          type="button"
          onClick={() => setAvailability(!availability)}
          className={cn(
            'text-sm px-3 py-1.5 rounded-full border transition-colors',
            availability ? 'border-green-500 bg-green-500/20 text-green-300' : 'border-white/10 text-muted-foreground hover:border-white/20'
          )}
        >
          Available now
        </button>
      </div>

      {/* Domain */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Domain</h3>
        <div className="flex flex-wrap gap-2">
          {DOMAIN_OPTIONS.map(d => (
            <button
              key={d}
              type="button"
              onClick={() => toggleDomain(d)}
              className={cn(
                'text-xs px-2.5 py-1 rounded-full border transition-colors',
                domains.includes(d) ? 'border-violet-500 bg-violet-500/20 text-violet-300' : 'border-white/10 text-muted-foreground hover:border-white/20'
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Skills</h3>
        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map(s => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSkill(s)}
              className={cn(
                'text-xs px-2.5 py-1 rounded-full border transition-colors',
                skills.includes(s) ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300' : 'border-white/10 text-muted-foreground hover:border-white/20'
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* College */}
      <div>
        <h3 className="font-semibold text-sm mb-3">College</h3>
        <Input
          value={college}
          onChange={e => setCollege(e.target.value)}
          placeholder="e.g. IIT Bombay"
          className="h-9"
        />
      </div>

      <Button onClick={() => applyFilters()} className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-0">
        Apply Filters
      </Button>
    </div>
  )

  return (
    <div className="flex gap-8">
      {/* Sidebar filters - desktop */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-24 h-fit">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold">Filters</h2>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                <X className="h-3 w-3" /> Clear
              </button>
            )}
          </div>
          <FilterPanel />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Search bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && applyFilters()}
              placeholder="Search students by name, college, bio..."
              className="pl-10 h-11"
            />
          </div>
          <Button onClick={() => applyFilters()} className="h-11 bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-0">
            Search
          </Button>
          {/* Mobile filter */}
          <Sheet>
            <SheetTrigger className={cn(buttonVariants({ variant: "outline", size: "icon" }), "h-11 w-11 lg:hidden")}>
              <SlidersHorizontal className="h-4 w-4" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterPanel />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Active filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.map(s => (
              <Badge key={s} variant="secondary" className="gap-1 text-xs">
                {s} <button onClick={() => { toggleSkill(s); applyFilters() }}><X className="h-3 w-3" /></button>
              </Badge>
            ))}
            {domains.map(d => (
              <Badge key={d} variant="secondary" className="gap-1 text-xs">
                {d} <button onClick={() => { toggleDomain(d); applyFilters() }}><X className="h-3 w-3" /></button>
              </Badge>
            ))}
          </div>
        )}

        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{total}</span> students found
          </p>
        </div>

        {/* Student grid */}
        {initialStudents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl font-medium mb-2">No students found</p>
            <p className="text-muted-foreground">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {initialStudents.map((student: any) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => applyFilters(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground px-3">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => applyFilters(currentPage + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
