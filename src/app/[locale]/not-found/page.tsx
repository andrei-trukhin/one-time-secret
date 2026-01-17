import Link from 'next/link'
import { getDictionary } from '@/dictionaries/dictionaries'
import { Locale } from '@/config/i18n'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <div className="flex min-h-[calc(100vh-64px)] justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
      <main className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col items-center justify-center py-2 px-4 sm:py-4 sm:px-16 bg-white dark:bg-black border-x border-zinc-100 dark:border-zinc-900">
        <div className="flex flex-col items-center gap-8 text-center w-full">
          <div className="flex flex-col gap-2 items-center">
            <h1 className="max-w-md text-2xl sm:text-3xl font-semibold leading-tight sm:leading-10 tracking-tight text-black dark:text-zinc-50">
              {dict.notFound.title}
            </h1>
            <p className="max-w-md text-zinc-500 dark:text-zinc-400 text-base sm:text-lg">
              {dict.notFound.description}
            </p>
          </div>
          <Link
            href={`/${locale}`}
            className="inline-flex h-10 items-center justify-center rounded-md bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-300"
          >
            {dict.notFound.backHome}
          </Link>
        </div>
      </main>
    </div>
  )
}
