export const locales = ['en', 'ru'] as const
export type Locale = (typeof locales)[number]

export const localeMetadata: Record<Locale, { label: string; icon: string }> = {
  en: { label: 'English', icon: '🇺🇸' },
  ru: { label: 'Русский', icon: '🇷🇺' },
}

export const defaultLocale: Locale = 'en'
