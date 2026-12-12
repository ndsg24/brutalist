import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

function MaximalistSuppliersMobile({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'e518efb80c'}
      data-figma="2017:40593"
      data-name="Maximalist   ·   Suppliers   /   Mobile"
    >
      <p className="e8072039cc" data-figma="2017:40594">
        <Copy message="surplusStock" />
      </p>
      <p className="e1142af7c9" data-figma="2017:40595">
        <Copy message="saleVisibility" />
      </p>
      <button
        data-press="paper"
        data-size="large"
        className="e885032b5c"
        data-figma="2017:40596"
        data-name="Store / V2 / Collection / Offer stock"
        aria-label={translate('offerStock')}
        type="button"
        data-action="supplier"
      >
        <p className="ee659b128a" data-figma="2017:40597">
          <Copy message="offerStock" />
        </p>
      </button>
    </div>
  );
}

export default function MobileSuppliers() {
  return (
    <div className="ea6a9103dd" data-figma="13:366" data-name="Inventory clearance">
      <MaximalistSuppliersMobile className="efa20eb679" />
    </div>
  );
}
