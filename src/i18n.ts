import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './config/locales/en/translation.json';
import ruTranslation from './config/locales/ru/translation.json';
import deTranslation from './config/locales/de/translation.json';
import esTranslation from './config/locales/es/translation.json';
import frTranslation from './config/locales/fr/translation.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslation,
      },
      ru: {
        translation: ruTranslation,
      },
      de: {
        translation: deTranslation,
      },
      es: {
        translation: esTranslation,
      },
      fr: {
        translation: frTranslation,
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
