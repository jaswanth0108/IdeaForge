interface StatsProps {
  studentCount: number
  projectCount: number
  recruiterCount: number
}

export default function Stats({ studentCount, projectCount, recruiterCount }: StatsProps) {
  const stats = [
    { value: `${(studentCount / 1000).toFixed(1)}K+`, label: 'Student Profiles', color: 'from-violet-500 to-purple-500' },
    { value: `${projectCount}+`, label: 'Projects Showcased', color: 'from-indigo-500 to-blue-500' },
    { value: `${recruiterCount}+`, label: 'Active Recruiters', color: 'from-emerald-500 to-teal-500' },
    { value: '500+', label: 'Companies Hiring', color: 'from-rose-500 to-pink-500' },
  ]

  return (
    <section className="py-16 border-y border-white/10 bg-gradient-to-r from-violet-950/20 via-background to-indigo-950/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
