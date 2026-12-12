import type { Product } from '@conce/commerce';
import { useTranslation } from 'react-i18next';

import { useDesign } from '@conce/storefront/shared/designs/scope';
import { designColor } from './design-merchandising';
import { useCurrency } from '@conce/storefront/shared/i18n/use-currency';
import { productLabels } from './index';

export function useProductText(product: Product) {
  const { t } = useTranslation('common');
  const clp = useCurrency();
  const color = designColor(product, useDesign());
  const labels = productLabels.get(product.sku);

  return {
    productName: labels ? t(labels.name) : product.name,
    colorName: color.key ? t(color.key) : product.color,
    colorSwatch: color.swatch,
    clp,
  };
}
