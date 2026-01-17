import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './config/locales/en/translation.json';
import ruTranslation from './config/locales/ru/translation.json';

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
      fr: {
        translation: enTranslation,
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
