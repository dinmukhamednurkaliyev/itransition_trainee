import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import english from './translations/en.json';
import russian from './translations/ru.json';

i18next.on('languageChanged', (language) => {
  document.documentElement.lang = language;
  document.title = i18next.t('game.title');
});

void i18next.use(initReactI18next).init({
  resources: {
    en: {
      translation: english,
    },
    ru: {
      translation: russian,
    },
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'ru'],
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
});
