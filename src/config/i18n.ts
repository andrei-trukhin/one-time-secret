export const locales = ['en', 'de', 'es', 'fr', 'ru'] as const
export type Locale = (typeof locales)[number]

export const localeMetadata: Record<Locale, { label: string; icon: string }> = {
  en: { label: 'English', icon: '🇺🇸' },
  de: { label: 'Deutsch', icon: '🇩🇪' },
  es: { label: 'Español', icon: '🇪🇸' },
  fr: { label: 'Français', icon: '🇫🇷' },
  ru: { label: 'Русский', icon: '🇷🇺' },
}

export const defaultLocale: Locale = 'en'
