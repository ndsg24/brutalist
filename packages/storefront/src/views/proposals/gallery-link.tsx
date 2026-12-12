'use client';

import type { ReactNode } from 'react';
import { usePreferences } from '@conce/storefront/features/preferences';
import { designIndexPath } from '@conce/storefront/shared/designs/registry';
import { pagesBase, languageRoot } from '@conce/storefront/shared/i18n/static-language';

export function GalleryLink({ children }: { children: ReactNode }) {
  const { language } = usePreferences();
  const root = pagesBase ? languageRoot(language) : process.env.NEXT_PUBLIC_GALLERY_ORIGIN || '';

  return <a href={root + designIndexPath + '/'}>{children}</a>;
}
