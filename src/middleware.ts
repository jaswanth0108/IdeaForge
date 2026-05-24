import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import NextAuth from 'next-auth'
import { authConfig } from '@/lib/auth.config'

const { auth } = NextAuth(authConfig)

const publicRoutes = ['/', '/login', '/register']
const studentRoutes = ['/dashboard/student']
const recruiterRoutes = ['/dashboard/recruiter']
const adminRoutes = ['/dashboard/admin']

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  // Allow public routes
  if (publicRoutes.some(r => pathname === r) || pathname.startsWith('/students/') || pathname.startsWith('/api/auth')) {
    return NextResponse.next()
  }

  // Redirect unauthenticated users
  if (!session?.user) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', req.nextUrl.pathname + req.nextUrl.search)
    return NextResponse.redirect(loginUrl)
  }

  const role = session.user.role

  // Role-based route protection
  if (pathname.startsWith('/dashboard/admin') && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard/student', req.url))
  }

  if (pathname.startsWith('/dashboard/recruiter') && role !== 'RECRUITER' && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard/student', req.url))
  }

  if (pathname.startsWith('/dashboard/student') && role !== 'STUDENT' && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard/recruiter', req.url))
  }

  // Redirect /dashboard to role-specific dashboard
  if (pathname === '/dashboard') {
    if (role === 'ADMIN') return NextResponse.redirect(new URL('/dashboard/admin', req.url))
    if (role === 'RECRUITER') return NextResponse.redirect(new URL('/dashboard/recruiter', req.url))
    return NextResponse.redirect(new URL('/dashboard/student', req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.svg$).*)'],
}
