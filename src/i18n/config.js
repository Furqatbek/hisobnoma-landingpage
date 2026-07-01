import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslations from './translations/en.json';
import ruTranslations from './translations/ru.json';
import uzCyrlTranslations from './translations/uz-Cyrl.json';
import uzLatnTranslations from './translations/uz-Latn.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      ru: { translation: ruTranslations },
      'uz-Cyrl': { translation: uzCyrlTranslations },
      'uz-Latn': { translation: uzLatnTranslations }
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;