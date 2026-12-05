import { getDictionary } from '@/dictionaries/dictionaries'
import React from 'react'
import { Locale, locales } from '@/config/i18n'
import { notFound } from 'next/navigation'
import { MainAbout } from '@/components/MainAbout'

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
    <main className="flex w-full">
      <div className="flex flex-col items-center w-full mx-2 md:mx-0">
        <MainAbout about={dict.about} />
      </div>
    </main>
  )
}
