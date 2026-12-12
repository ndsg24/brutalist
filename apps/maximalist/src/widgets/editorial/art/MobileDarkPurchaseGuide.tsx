import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

export default function MobileDarkPurchaseGuide() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e918be81e5" data-figma="39:5654" data-name="Purchase guide">
      <div
        className="ee8799809f"
        data-figma="2016:38160"
        data-name="Maximalist   ·   Purchase guide   /   Mobile"
      >
        <p className="e47f0ec8b1" data-figma="I2016:38160;2016:37862">
          <Copy message="purchaseGuide" />
        </p>
        <button
          className="e155b8a413"
          data-figma="I2016:38160;2016:37863"
          data-name="Step 01"
          aria-label={translate('chooseStylesLink')}
          type="button"
          data-action="wholesale"
        >
          <div className="ea230ab90b" data-figma="I2016:38160;2016:37864" data-name="Rule" />
          <p className="ea02aaee7a" data-figma="I2016:38160;2016:37865">
            01
          </p>
          <p className="ea69ff24f2" data-figma="I2016:38160;2016:37866">
            <Copy message="chooseStyles" />
          </p>
          <p className="e641a0bef2" data-figma="I2016:38160;2016:37867">
            ↗
          </p>
        </button>
        <button
          className="e05697bb6c"
          data-figma="I2016:38160;2016:37869"
          data-name="Step 02"
          aria-label={translate('stockLink')}
          type="button"
          data-action="wholesale"
        >
          <div className="ea230ab90b" data-figma="I2016:38160;2016:37870" data-name="Rule" />
          <p className="ea02aaee7a" data-figma="I2016:38160;2016:37871">
            02
          </p>
          <p className="ea69ff24f2" data-figma="I2016:38160;2016:37872">
            <Copy message="confirmStock" />
          </p>
          <p className="e641a0bef2" data-figma="I2016:38160;2016:37873">
            ↗
          </p>
        </button>
        <button
          className="ee16eee8be"
          data-figma="I2016:38160;2016:37875"
          data-name="Step 03"
          aria-label={translate('pickupLink')}
          type="button"
          data-action="wholesale"
        >
          <div className="ea230ab90b" data-figma="I2016:38160;2016:37876" data-name="Rule" />
          <p className="ea02aaee7a" data-figma="I2016:38160;2016:37877">
            03
          </p>
          <p className="ea69ff24f2" data-figma="I2016:38160;2016:37878">
            <Copy message="collectOrder" />
          </p>
          <p className="e641a0bef2" data-figma="I2016:38160;2016:37879">
            ↗
          </p>
        </button>
        <Link
          data-press="paper"
          className="ea2afab145"
          data-figma="I2016:38160;2016:37881"
          data-name="Store / V2 / Collection / Start order"
          aria-label={translate('startOrder')}
          href={publicLinks.routes.catalog}
        >
          <p className="e01c9e3758" data-figma="I2016:38160;2016:37882">
            <Copy message="startOrder" />
          </p>
        </Link>
        <a
          data-press="secondary"
          className="ea3007bbcd"
          data-figma="I2016:38160;2016:37884"
          data-name="Store / V2 / Collection / Frequently asked questions"
          aria-label={translate('frequentQuestions')}
          href="#questions"
        >
          <p className="e1bf797419" data-figma="I2016:38160;2016:37885">
            <Copy message="commonQuestions" />
          </p>
        </a>
      </div>
    </div>
  );
}
