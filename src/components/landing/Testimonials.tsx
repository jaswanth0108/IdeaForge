import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: "I got shortlisted by Google and Microsoft within 2 weeks of posting my project on IdeaForge. The platform is incredible for students who build real things.",
    author: "Arjun Mehta",
    role: "Software Engineering Intern @ Google",
    college: "IIT Bombay",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun",
  },
  {
    quote: "As a recruiter, IdeaForge is gold. I can see actual project code, demos, and impact metrics — not just resume bullet points. Found 3 great hires last quarter.",
    author: "Sarah Chen",
    role: "Senior Technical Recruiter",
    college: "Google",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
  },
  {
    quote: "My CropSense project went viral on the platform and led to 3 collaboration requests and a research grant. IdeaForge is where student work gets seen.",
    author: "Ananya Gupta",
    role: "ML Engineer & Researcher",
    college: "NIT Trichy",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ananya",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-violet-950/10 to-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-wider mb-3">Success stories</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Loved by{' '}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              thousands
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/5 hover:border-white/20 transition-all duration-300"
            >
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-sm text-muted-foreground leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <img src={t.avatar} className="h-10 w-10 rounded-full bg-violet-900" alt={t.author} />
                <div>
                  <p className="text-sm font-semibold">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                  <p className="text-xs text-violet-400">{t.college}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
