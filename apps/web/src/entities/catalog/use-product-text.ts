import type { Product } from '@conce/commerce';
import { useTranslation } from 'react-i18next';

import { useCurrency } from '@/shared/i18n/use-currency';
import { productLabels } from './index';

export function useProductText(product: Product) {
  const { t } = useTranslation('common');
  const clp = useCurrency();
  const labels = productLabels.get(product.sku);

  return {
    productName: labels ? t(labels.name) : product.name,
    colorName: labels ? t(labels.color) : product.color,
    clp,
  };
}
