import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { locales, defaultLocale } from '@/config/i18n'

export function proxy(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (
    pathnameHasLocale || 
    pathname === '/robots.txt' || 
    pathname === '/sitemap.xml'
  ) return

  // Always rewrite to the default locale if no locale is present
  request.nextUrl.pathname = pathname === '/' 
    ? `/${defaultLocale}` 
    : `/${defaultLocale}${pathname}`
    
  return NextResponse.rewrite(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next), API routes and images
    '/((?!_next|api|favicon.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpg|jpeg|gif|svg|webp)$).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
}
