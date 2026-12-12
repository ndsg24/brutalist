'use client';

import { createInstance } from 'i18next';
import { use, useEffect, useMemo, type ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';

import { documentLanguages, loadDictionary, type Language } from './resources';

export function TranslationProvider({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  const dictionary = use(loadDictionary(language));
  const instance = useMemo(() => {
    const i18n = createInstance();
    void i18n.init({
      lng: language,
      fallbackLng: false,
      defaultNS: 'common',
      resources: { [language]: dictionary },
      initAsync: false,
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });

    return i18n;
  }, [language, dictionary]);

  useEffect(() => {
    document.documentElement.lang = documentLanguages[language];
  }, [language]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
