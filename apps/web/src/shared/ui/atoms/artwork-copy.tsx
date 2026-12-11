import { useTranslation } from 'react-i18next';

import type { LocaleResources } from '@/shared/i18n/resources';

export function Copy({ message }: { message: keyof LocaleResources['artwork'] }) {
  const { t } = useTranslation('artwork');

  return t(message);
}
