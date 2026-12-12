import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { documentLanguages, type Language } from './resources';

export function useCurrency() {
  const { i18n } = useTranslation();

  return useMemo(
    () =>
      new Intl.NumberFormat(documentLanguages[i18n.language as Language], {
        style: 'currency',
        currency: 'CLP',
        currencyDisplay: 'narrowSymbol',
        maximumFractionDigits: 0,
      }).format,
    [i18n.language],
  );
}
