import { cookies } from 'next/headers';
import { cache } from 'react';

import { isLanguage, languageCookie } from './resources';

export const requestLanguage = cache(async () => {
  const buildLanguage = process.env.PAGES_LANGUAGE;

  if (process.env.NEXT_PUBLIC_PAGES_BASE && isLanguage(buildLanguage)) {
    return buildLanguage;
  }

  const value = (await cookies()).get(languageCookie)?.value;

  return isLanguage(value) ? value : 'es';
});
