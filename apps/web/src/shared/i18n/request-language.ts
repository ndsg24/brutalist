import { cookies } from 'next/headers';
import { cache } from 'react';

import { isLanguage, languageCookie } from './resources';

export const requestLanguage = cache(async () => {
  const value = (await cookies()).get(languageCookie)?.value;

  return isLanguage(value) ? value : 'es';
});
