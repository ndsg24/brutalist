import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

function MaximalistSuppliersDesktop({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'e3feb71756'}
      data-figma="2017:40577"
      data-name="Maximalist   ·   Suppliers   /   Desktop"
    >
      <p className="ee0ca7d81f" data-figma="2017:40586">
        <Copy message="surplusStock" />
      </p>
      <p className="e6a34f00f4" data-figma="2017:40589">
        <Copy message="saleVisibility" />
      </p>
      <button
        data-press="paper"
        data-size="large"
        className="ecc41caf5b"
        data-figma="2017:40590"
        data-name="Store / V2 / Collection / Offer stock"
        aria-label={translate('offerStock')}
        type="button"
        data-action="supplier"
      >
        <p className="e2c6f95409" data-figma="2017:40591">
          <Copy message="offerStock" />
        </p>
      </button>
    </div>
  );
}

export default function DesktopSuppliers() {
  return (
    <div className="ea6a9103dd" data-figma="13:284" data-name="Inventory clearance">
      <MaximalistSuppliersDesktop className="e0904b1ec2" />
    </div>
  );
}
