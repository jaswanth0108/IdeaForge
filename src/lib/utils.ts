import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return String(num)
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (seconds < 60) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function getProjectTypeColor(type: string): string {
  const colors: Record<string, string> = {
    PERSONAL: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    TEAM: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    HACKATHON: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    RESEARCH: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    OPEN_SOURCE: 'bg-green-500/20 text-green-300 border-green-500/30',
    INTERNSHIP: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  }
  return colors[type] || 'bg-white/10 text-muted-foreground'
}

export function getStageColor(stage: string): string {
  const colors: Record<string, string> = {
    CONCEPT: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    RESEARCH: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    PROTOTYPE: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    MVP: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    SCALING: 'bg-green-500/20 text-green-300 border-green-500/30',
  }
  return colors[stage] || 'bg-white/10 text-muted-foreground'
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    OPEN: 'bg-green-500/20 text-green-300 border-green-500/30',
    IN_PROGRESS: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    COMPLETED: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    ABANDONED: 'bg-red-500/20 text-red-300 border-red-500/30',
  }
  return colors[status] || 'bg-white/10 text-muted-foreground'
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}
