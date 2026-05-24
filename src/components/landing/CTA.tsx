import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 px-8 py-16 sm:px-16 sm:py-24 text-center">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute -top-24 -right-24 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />

          <div className="relative">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 mb-6 mx-auto">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Ready to forge your future?
            </h2>
            <p className="text-lg text-violet-100 max-w-2xl mx-auto mb-10">
              Join thousands of students who are showcasing their work and getting hired by top companies. Your next big opportunity is one profile away.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-white text-violet-700 hover:bg-violet-50 h-12 px-8 text-base font-semibold shadow-xl"
              >
                <Link href="/register">
                  Start for Free <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base font-semibold"
              >
                <Link href="/explore">Browse Talent</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-violet-200">No credit card required · Free forever for students</p>
          </div>
        </div>
      </div>
    </section>
  )
}
