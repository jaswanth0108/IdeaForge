import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Sparkles, Users, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-violet-950/10 py-20 sm:py-32">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 h-[600px] w-[600px] rounded-full bg-violet-500/10 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-32 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-3xl animate-pulse [animation-delay:1s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-violet-400/5 blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 flex justify-center">
            <Badge
              variant="outline"
              className="rounded-full border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 font-medium"
            >
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              The #1 platform for student innovators
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-6">
            Where Student{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Innovators
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M0 10 Q75 0 150 8 Q225 16 300 4" stroke="url(#grad1)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            {' '}Meet{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Opportunity
            </span>
          </h1>

          <p className="mt-6 text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Showcase your projects, submit groundbreaking ideas, form dream teams, and get discovered by recruiters from top companies — all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0 h-12 px-8 text-base font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300"
            >
              <Link href="/register?role=STUDENT">
                I'm a Student <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 px-8 text-base font-semibold border-white/20 hover:bg-white/5 transition-all duration-300"
            >
              <Link href="/register?role=RECRUITER">
                <Users className="mr-2 h-4 w-4" />
                I'm a Recruiter
              </Link>
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-2">
                {['arjun', 'sneha', 'vikram', 'ananya'].map((name) => (
                  <img
                    key={name}
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`}
                    className="h-7 w-7 rounded-full border-2 border-background bg-violet-900"
                    alt={name}
                  />
                ))}
              </div>
              <span>Join 20,000+ students</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>4.9/5 by students</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-green-400">●</span>
              <span>500+ companies recruiting</span>
            </div>
          </div>
        </div>

        {/* Hero visual — dashboard preview mockup */}
        <div className="mt-20 relative mx-auto max-w-5xl">
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-3 shadow-2xl shadow-violet-900/20 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3 px-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-green-500/80" />
              <div className="ml-2 flex-1 rounded-md bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                app.ideaforge.dev/explore
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Arjun Mehta', college: 'IIT Bombay', skills: ['React', 'ML', 'Node.js'], views: '2.4K' },
                { name: 'Sneha Reddy', college: 'BITS Pilani', skills: ['Flutter', 'Go', 'Redis'], views: '1.8K' },
                { name: 'Vikram Singh', college: 'IIT Delhi', skills: ['Solidity', 'Ethereum', 'React'], views: '3.1K' },
              ].map((student) => (
                <div key={student.name} className="rounded-xl bg-white/5 p-4 space-y-3 border border-white/5 hover:border-violet-500/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`}
                      className="h-10 w-10 rounded-full bg-violet-900"
                      alt={student.name}
                    />
                    <div>
                      <p className="text-sm font-medium leading-tight">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.college}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {student.skills.map(skill => (
                      <span key={skill} className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300">{skill}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{student.views} profile views</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">Available</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Glow */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-violet-500/20 via-transparent to-indigo-500/20 blur-xl -z-10" />
        </div>
      </div>
    </section>
  )
}
