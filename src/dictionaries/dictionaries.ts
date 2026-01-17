import 'server-only'
import { Locale } from '@/config/i18n'

const dictionaries = {
  en: () => import('./en.json').then((module) => module.default),
  ru: () => import('./ru.json').then((module) => module.default),
}

export const getDictionary = async (locale: Locale) => {
  // if (locale === 'ru') return dictionaries.ru()
  return dictionaries.en()
}
