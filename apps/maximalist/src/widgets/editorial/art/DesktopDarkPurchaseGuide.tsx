import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

export default function DesktopDarkPurchaseGuide() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e918be81e5" data-figma="39:5531" data-name="Purchase guide">
      <div
        className="e947fd5dd2"
        data-figma="2016:38142"
        data-name="Maximalist   ·   Purchase guide   /   Desktop"
      >
        <p className="e3ef0855e9" data-figma="I2016:38142;2016:37839">
          <Copy message="purchaseGuide" />
        </p>
        <button
          className="ea6f8bcafb"
          data-figma="I2016:38142;2016:37840"
          data-name="Step 01"
          aria-label={translate('chooseStyles')}
          type="button"
          data-action="wholesale"
        >
          <div className="edc20ee3fb" data-figma="I2016:38142;2016:37841" data-name="Rule" />
          <p className="e836f1007b" data-figma="I2016:38142;2016:37842">
            01
          </p>
          <p className="e19029d38d" data-figma="I2016:38142;2016:37843">
            <Copy message="chooseStyles" />
          </p>
        </button>
        <button
          className="e553065ed0"
          data-figma="I2016:38142;2016:37845"
          data-name="Step 02"
          aria-label={translate('stock')}
          type="button"
          data-action="wholesale"
        >
          <div className="edc20ee3fb" data-figma="I2016:38142;2016:37846" data-name="Rule" />
          <p className="e836f1007b" data-figma="I2016:38142;2016:37847">
            02
          </p>
          <p className="e19029d38d" data-figma="I2016:38142;2016:37848">
            <Copy message="confirmStock" />
          </p>
        </button>
        <button
          className="efc4b29104"
          data-figma="I2016:38142;2016:37850"
          data-name="Step 03"
          aria-label={translate('pickup')}
          type="button"
          data-action="wholesale"
        >
          <div className="edc20ee3fb" data-figma="I2016:38142;2016:37851" data-name="Rule" />
          <p className="e836f1007b" data-figma="I2016:38142;2016:37852">
            03
          </p>
          <p className="e19029d38d" data-figma="I2016:38142;2016:37853">
            <Copy message="collectOrder" />
          </p>
        </button>
        <Link
          data-press="paper"
          className="eb224d92c2"
          data-figma="I2016:38142;2016:37855"
          data-name="Store / V2 / Collection / Start order"
          aria-label={translate('startOrder')}
          href={publicLinks.routes.catalog}
        >
          <p className="ed7684cf74" data-figma="I2016:38142;2016:37856">
            <Copy message="startOrder" />
          </p>
        </Link>
        <a
          data-press="secondary"
          className="ebd246fdbd"
          data-figma="I2016:38142;2016:37858"
          data-name="Store / V2 / Collection / Frequently asked questions"
          aria-label={translate('frequentQuestions')}
          href="#questions"
        >
          <p className="e3bd937a26" data-figma="I2016:38142;2016:37859">
            <Copy message="commonQuestions" />
          </p>
        </a>
      </div>
    </div>
  );
}
