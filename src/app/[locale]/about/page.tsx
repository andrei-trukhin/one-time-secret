import { getDictionary } from '@/dictionaries/dictionaries'
import React from 'react'
import { Locale, locales } from '@/config/i18n'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!locales.includes(locale as Locale)) {
    notFound()
  }
  const dict = await getDictionary(locale as Locale)

  return (
    <div className="flex min-h-[calc(100vh-64px)] justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
      <main className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col items-center py-2 px-4 sm:py-4 sm:px-16 bg-white dark:bg-black border-x border-zinc-100 dark:border-zinc-900">
        <div className="flex flex-col items-start gap-8 w-full mt-1 sm:mt-2">
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              {dict.about.title}
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 text-left">
              {dict.about.description}
            </p>
          </div>

          <section className="flex flex-col gap-4 w-full">
            <h2 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
              {dict.about.creationFlow.title}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              {dict.about.creationFlow.description}
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {Object.entries(dict.about.creationFlow.steps).map(([key, step]: [string, any]) => (
                <div key={key} className="flex flex-col gap-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                    {(step as any).title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {(step as any).description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4 w-full">
            <h2 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
              {dict.about.retrievalFlow.title}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              {dict.about.retrievalFlow.description}
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {Object.entries(dict.about.retrievalFlow.steps).map(([key, step]: [string, any]) => (
                <div key={key} className="flex flex-col gap-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                    {(step as any).title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {(step as any).description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4 w-full">
            <h2 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
              {dict.about.enhancedSecurity.title}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              {dict.about.enhancedSecurity.description}
            </p>
            <div className="flex flex-col gap-6">
              {Object.entries(dict.about.enhancedSecurity.features).map(([key, feature]: [string, any]) => (
                <div key={key} className="flex flex-col gap-3 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                    {(feature as any).title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {(feature as any).description}
                  </p>
                  <ul className="list-disc list-inside flex flex-col gap-1">
                    {(feature as any).points.map((point: string, index: number) => (
                      <li key={index} className="text-zinc-600 dark:text-zinc-400">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
