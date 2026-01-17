import { getDictionary } from '@/dictionaries/dictionaries'
import React from 'react'
import { Locale, locales } from '@/config/i18n'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!locales.includes(locale as Locale)) {
    notFound()
  }
  const dict: any = await getDictionary(locale as Locale)

  return (
    <div className="flex min-h-[calc(100vh-64px)] justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
      <main className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col items-center py-2 px-4 sm:py-4 sm:px-16 bg-white dark:bg-black border-x border-zinc-100 dark:border-zinc-900">
        <div className="flex flex-col items-start gap-8 w-full mt-1 sm:mt-2">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              {dict.privacy.title}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {dict.privacy.effectiveDate}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-lg text-zinc-600 dark:text-zinc-400 text-left">
              {dict.privacy.intro}
            </p>
            <p className="text-lg font-medium text-zinc-800 dark:text-zinc-200 text-left">
              {dict.privacy.summary}
            </p>
          </div>

          <div className="flex flex-col gap-8 w-full">
            {dict.privacy.sections.map((section: any, index: number) => (
              <section key={index} className="flex flex-col gap-4">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {section.title}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {section.content}
                </p>
                {section.list && (
                  <ul className="list-disc pl-5 flex flex-col gap-2">
                    {section.list.map((item: string, itemIndex: number) => (
                      <li
                        key={itemIndex}
                        className="text-zinc-600 dark:text-zinc-400"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
