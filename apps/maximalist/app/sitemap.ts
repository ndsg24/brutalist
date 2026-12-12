import type { MetadataRoute } from 'next';

import { languages } from '@conce/storefront/shared/i18n/resources';
import { languageAlternates, localizedUrl, siteOrigin } from '@conce/storefront/shared/seo/site';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();

  if (!origin) {
    return [];
  }

  return (['home', 'catalog'] as const).flatMap((page) =>
    languages.map((language) => ({
      url: localizedUrl(origin, page, language),
      alternates: { languages: languageAlternates(origin, page) },
    })),
  );
}
