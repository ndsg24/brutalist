'use client';
import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';
type Language = 'es' | 'en' | 'pt';
const PreferenceContext = createContext<{
  dark: boolean;
  language: Language | null;
  toggle: () => void;
  choose: (l: Language) => void;
}>({ dark: false, language: null, toggle: () => {}, choose: () => {} });
const subscribe = (fn: () => void) => {
  window.addEventListener('conce-preferences', fn);
  window.addEventListener('storage', fn);
  return () => {
    window.removeEventListener('conce-preferences', fn);
    window.removeEventListener('storage', fn);
  };
};
const values = () => {
  try {
    return localStorage.getItem('conce.preferences') || 'light:es';
  } catch {
    return 'light:es';
  }
};
const server = () => 'light:es';
export function Preferences({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, values, server);
  const [theme, lang] = raw.split(':');
  const dark = theme === 'dark';
  const language = ['es', 'en', 'pt'].includes(lang) ? (lang as Language) : null;
  const save = (t: string, l: string) => {
    try {
      localStorage.setItem('conce.preferences', t + ':' + l);
    } catch {
      return;
    }
    window.dispatchEvent(new Event('conce-preferences'));
  };
  return (
    <PreferenceContext.Provider
      value={{
        dark,
        language,
        toggle: () => save(dark ? 'light' : 'dark', lang || ''),
        choose: (l) => save(theme, l),
      }}
    >
      <div data-theme={dark ? 'dark' : 'light'}>{children}</div>
    </PreferenceContext.Provider>
  );
}
export const usePreferences = () => useContext(PreferenceContext);
export function Copy({
  original,
  es,
  en,
  pt,
}: {
  original: string;
  es: string;
  en: string;
  pt: string;
}) {
  const { language } = usePreferences();
  return language ? { es, en, pt }[language] : original;
}
