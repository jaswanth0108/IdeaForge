import { Code2, Lightbulb, Users, Search, Bell, Shield } from 'lucide-react'

const features = [
  {
    icon: Code2,
    title: 'Showcase Projects',
    description: 'Present your work with GitHub links, live demos, screenshots, impact metrics, and team contribution breakdowns.',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Lightbulb,
    title: 'Submit Ideas',
    description: 'Share your innovative ideas with problem statements, solutions, and collaboration needs to attract co-founders.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Users,
    title: 'Form Teams',
    description: 'Invite collaborators, apply to existing projects, and build your dream team through our matching system.',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Search,
    title: 'Get Discovered',
    description: 'Recruiters from 500+ companies search and filter by skills, tech stack, college, domain, and availability.',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Stay on top of profile views, team invites, shortlists, outreach messages, and project updates in real-time.',
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-500/10',
  },
  {
    icon: Shield,
    title: 'Trusted Platform',
    description: 'Moderated content, verified companies, and transparent reporting ensure a safe and professional ecosystem.',
    color: 'from-indigo-500 to-violet-500',
    bg: 'bg-indigo-500/10',
  },
]

export default function Features() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-wider mb-3">Everything you need</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Built for the{' '}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              next generation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A complete ecosystem for student innovation — from idea to opportunity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-6 w-6 bg-gradient-to-br ${feature.color} bg-clip-text`} style={{ color: 'transparent', background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
