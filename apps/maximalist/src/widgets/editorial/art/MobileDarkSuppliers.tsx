import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

export default function MobileDarkSuppliers() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="ea6a9103dd" data-figma="39:5695" data-name="Inventory clearance">
      <div
        className="efa20eb679"
        data-figma="2017:40669"
        data-name="Maximalist   ·   Suppliers   /   Mobile"
      >
        <p className="e8072039cc" data-figma="I2017:40669;2017:40594">
          <Copy message="surplusStock" />
        </p>
        <p className="e1142af7c9" data-figma="I2017:40669;2017:40595">
          <Copy message="saleVisibility" />
        </p>
        <button
          data-press="paper"
          data-size="large"
          className="e885032b5c"
          data-figma="I2017:40669;2017:40596"
          data-name="Store / V2 / Collection / Offer stock"
          aria-label={translate('offerStock')}
          type="button"
          data-action="supplier"
        >
          <p className="ee659b128a" data-figma="I2017:40669;2017:40597">
            <Copy message="offerStock" />
          </p>
        </button>
      </div>
    </div>
  );
}
