import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import Providers from '@/components/layout/Providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'IdeaForge — Student Innovation & Talent Discovery',
    template: '%s | IdeaForge',
  },
  description: 'Where student innovators meet opportunity. Showcase projects, submit ideas, form teams, and get discovered by top recruiters.',
  keywords: ['student innovation', 'talent discovery', 'projects', 'ideas', 'internship', 'recruitment'],
  openGraph: {
    title: 'IdeaForge — Student Innovation & Talent Discovery',
    description: 'Where student innovators meet opportunity.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  )
}
