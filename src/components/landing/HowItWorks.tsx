import { UserPlus, FolderOpen, Users, Briefcase } from 'lucide-react'

const steps = [
  { icon: UserPlus, step: '01', title: 'Create Your Profile', desc: 'Sign up as a student, fill in your skills, college, bio, and what you\'re looking for.', color: 'text-violet-400' },
  { icon: FolderOpen, step: '02', title: 'Showcase Your Work', desc: 'Add projects with GitHub links, demos, and screenshots. Post your innovative ideas.', color: 'text-indigo-400' },
  { icon: Users, step: '03', title: 'Collaborate & Build', desc: 'Form teams, invite collaborators, or apply to join exciting projects.', color: 'text-cyan-400' },
  { icon: Briefcase, step: '04', title: 'Get Hired', desc: 'Recruiters discover and shortlist you. Accept outreach and land your dream role.', color: 'text-emerald-400' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-background to-violet-950/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-wider mb-3">Simple process</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            How it{' '}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">works</span>
          </h2>
          <p className="text-lg text-muted-foreground">From signup to your first opportunity in minutes</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[calc(12.5%+2rem)] right-[calc(12.5%+2rem)] h-px bg-gradient-to-r from-violet-500/30 via-indigo-500/30 to-emerald-500/30" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.step} className="relative flex flex-col items-center text-center group">
                <div className={`relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] mb-6 group-hover:border-white/20 group-hover:bg-white/5 transition-all duration-300 group-hover:-translate-y-2`}>
                  <Icon className={`h-9 w-9 ${step.color}`} />
                  <span className="absolute -top-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-xs font-bold text-white shadow-lg">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
