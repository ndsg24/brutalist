import { documentLanguages, type Language } from '../i18n/resources';
import publicLinks from '../locales/public-links.json';

export const publicPages = { home: '/', catalog: publicLinks.routes.catalog } as const;

export type PublicPage = keyof typeof publicPages;

export function siteOrigin() {
  const configured = process.env.SITE_URL?.trim();

  if (!configured) {
    return undefined;
  }

  const url = new URL(configured);

  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'SITE_URL must be an HTTP(S) origin without a path, credentials, query or fragment.',
    );
  }

  return url.origin;
}

export function localizedUrl(origin: string, page: PublicPage, language: Language) {
  const url = new URL(publicPages[page], origin);

  if (language !== 'es') {
    url.searchParams.set('lang', language);
  }

  return url.href;
}

export function languageAlternates(origin: string, page: PublicPage) {
  return {
    [documentLanguages.es]: localizedUrl(origin, page, 'es'),
    [documentLanguages.en]: localizedUrl(origin, page, 'en'),
    [documentLanguages.pt]: localizedUrl(origin, page, 'pt'),
    'x-default': localizedUrl(origin, page, 'es'),
  };
}
