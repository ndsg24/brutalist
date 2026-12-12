import type { MetadataRoute } from 'next';

import { siteOrigin } from '@conce/storefront/shared/seo/site';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: origin ? new URL('/sitemap.xml', origin).href : undefined,
  };
}
