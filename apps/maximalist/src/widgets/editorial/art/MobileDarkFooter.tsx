import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';
const imgDaniBrandMark = '/design/dani-brand-mark-8d1513a4489e3294.svg';

function MaximalistBackToTop({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e9a4ed6e0b'}
      data-figma="2064:57914"
      data-name="Back to top / Maximalist"
    >
      <div className="e8c6f7df16" data-figma="2064:57915" data-name="Button">
        <p className="ee90f8eabd" data-figma="2064:57916">
          ↑
        </p>
      </div>
    </div>
  );
}

function WhiteWhatsAppMark({ className }: { className?: string }) {
  return (
    <div
      className={className || 'edea9107c4'}
      data-figma="2052:53607"
      data-name="Social / whatsapp / white"
    >
      <div className="ecd52cc90c" data-figma="2052:53608" data-name="whatsapp">
        <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
      </div>
    </div>
  );
}

export default function MobileDarkFooter() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e37164d85a" data-figma="39:5699" data-name="Store, social links and privacy">
      <div
        className="e1543c52dc"
        data-figma="2017:41970"
        data-name="Maximalist   ·   Contact   /   Mobile"
      >
        <div className="eb1637ed5c" data-figma="I2017:41970;2017:41678" data-name="Rule" />
        <div className="eed7ca8c58" data-figma="I2017:41970;2017:41679" data-name="Brand / Home">
          <p className="e6c0504f25" data-figma="I2017:41970;2017:41680">
            <Copy message="footerBrand" />
          </p>
        </div>
        <button
          className="e212dccd05"
          data-figma="I2017:41970;2017:41681"
          aria-label="Lincoyán 877, Concepción"
          type="button"
          data-action="directions"
        >
          <p className="e7ebf03bbd">
            <Copy message="designerName" />
          </p>
        </button>
        <button
          className="e85c8e51e1"
          data-figma="I2017:41970;2017:41683"
          aria-label={translate('storeDirections')}
          type="button"
          data-action="directions"
        >
          <p className="e39c2b7646">
            <Copy message="footerAddress" />
          </p>
          <p className="e6370197f3">
            <Copy message="footerHours" />
          </p>
        </button>
        <button
          className="e4b0b8fa94"
          data-figma="I2017:41970;2017:41685"
          aria-label="WhatsApp +56 9 9929 5569 ↗"
          type="button"
          data-action="whatsapp"
        >
          <p className="e6370197f3">
            <Copy message="footerDirections" />
          </p>
        </button>
        <a
          className="e26683ab97"
          href="https://instagram.com/conce.outlet"
          data-figma="I2017:41970;2017:41687"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Instagram"
        >
          <p className="effaa92b3f" data-figma="I2017:41970;2017:41688">
            <Copy message="footerWhatsApp" />
          </p>
        </a>
        <a
          className="e19962c8f7"
          href="https://tiktok.com/@conceoutlet"
          data-figma="I2017:41970;2017:41690"
          target="_blank"
          rel="noopener noreferrer"
          data-name="TikTok"
        >
          <p className="effaa92b3f" data-figma="I2017:41970;2017:41691">
            <Copy message="footerInstagram" />
          </p>
        </a>
        <a
          className="ead8dcb669"
          href="https://facebook.com/conceoutlet"
          data-figma="I2017:41970;2017:41693"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Facebook"
        >
          <p className="effaa92b3f" data-figma="I2017:41970;2017:41694">
            <Copy message="footerTikTok" />
          </p>
        </a>
        <div className="e823cd57e9" data-figma="I2017:41970;2017:41696" data-name="Rule" />
        <button
          className="e740494b4d"
          data-figma="I2017:41970;2017:41697"
          data-name="Site/91 Privacy"
          aria-label={translate('privacy')}
          type="button"
          data-action="privacy"
        >
          <p className="eb720c2de9" data-figma="I2017:41970;2017:41698">
            <Copy message="footerFacebook" />
          </p>
        </button>
        <p className="ebff5c2cc3" data-figma="I2017:41970;2017:41700">
          <Copy message="footerPrivacy" />
        </p>
        <button
          data-press="paper"
          data-size="compact"
          className="e972b434e5"
          data-figma="I2017:41970;2017:41701"
          data-name="Store / V2 / Collection / Quick inquiry"
          aria-label={translate('quickInquiry')}
          type="button"
          data-action="quick"
        >
          <p className="e01c9e3758" data-figma="I2017:41970;2017:41702">
            <Copy message="footerCopyright" />
          </p>
        </button>
        <a
          className="e4c6151123"
          href="mailto:nelsondaniel.dev@gmail.com"
          data-figma="I2017:41970;2047:52659"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Web credit · Dani Silva"
        >
          <div className="e3b75991c2" data-figma="I2017:41970;2047:52659;2046:52681">
            <p className="e43d42ce9c">
              <Copy message="footerInquiry" />
            </p>
          </div>
          <div
            className="eb0c7e0144"
            data-figma="I2017:41970;2047:52659;2046:52682"
            data-name="Dani / Brand mark"
          >
            <img alt="" className="e0b91ac6d0" src={imgDaniBrandMark} />
          </div>
          <div className="ef13fd17cc" data-figma="I2017:41970;2047:52659;2046:52684">
            <p className="e43d42ce9c">
              <Copy message="footerCredit" />
            </p>
          </div>
        </a>
        <WhiteWhatsAppMark className="eb20b8496f" />
      </div>
      <MaximalistBackToTop className="e84e54fc34" />
    </div>
  );
}
