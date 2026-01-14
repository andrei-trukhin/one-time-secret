import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['en']

export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return

  const locale = 'en'

  // Rewrite to 'en' if the request is for the root path
  if (pathname === '/') {
    request.nextUrl.pathname = `/en`
    return NextResponse.rewrite(request.nextUrl)
  }

  // Redirect if there is no locale for other paths
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next|api|favicon.ico).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
}
