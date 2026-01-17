import { getDictionary } from '@/dictionaries/dictionaries'
import React from 'react'
import { Locale, locales } from '@/config/i18n'

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <div className="flex min-h-[calc(100vh-64px)] justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
      <main className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col items-center py-2 px-4 sm:py-4 sm:px-16 bg-white dark:bg-black border-x border-zinc-100 dark:border-zinc-900">
        <div className="flex flex-col items-start gap-8 w-full mt-1 sm:mt-2">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            {dict.about.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 text-left">
            {dict.about.description}
          </p>
          
          <div className="flex flex-col gap-4 w-full">
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">
              {dict.about.howItWorks}
            </h2>
            <ul className="list-decimal list-inside flex flex-col gap-2 text-zinc-600 dark:text-zinc-400 text-left">
              <li>{dict.about.step1}</li>
              <li>{dict.about.step2}</li>
              <li>{dict.about.step3}</li>
              <li>{dict.about.step4}</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
