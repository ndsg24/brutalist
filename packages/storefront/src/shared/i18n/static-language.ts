import type { Language } from './resources';

export const pagesBase = process.env.NEXT_PUBLIC_PAGES_BASE || '';

export const storefrontZone = process.env.NEXT_PUBLIC_STOREFRONT_ZONE || '';

export function languageRoot(language: Language) {
  return pagesBase + (language === 'es' ? '' : '/' + language);
}

export function switchStaticLanguage(current: Language, next: Language, url: URL) {
  const path = url.pathname.slice(languageRoot(current).length);
  url.pathname = languageRoot(next) + (path || '/');
  url.searchParams.delete('lang');

  return url.href;
}
