import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgGroup = '/design/group-84a5c7e6c009e3e3.svg';
const imgWhatsapp = '/design/whatsapp-0d91c4573d5a209a.svg';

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

function PrimaryDaniSignature({ className }: { className?: string }) {
  return (
    <a
      className={className || 'eb62b913cc'}
      href="mailto:nelsondaniel.dev@gmail.com"
      data-figma="2046:52670"
      target="_blank"
      rel="noopener noreferrer"
      data-name="Dani / Web signature / Charcoal / Primary"
    >
      <div className="ef9c4d8192" data-figma="2046:52671">
        <p className="e43d42ce9c">
          <Copy message="footerBrand" />
        </p>
      </div>
      <div className="e2cf762618" data-figma="2046:52672" data-name="Dani / Wordmark">
        <div className="eb3f126780" data-figma="2046:52673" data-name="Group">
          <img alt="" className="e0b91ac6d0" src={imgGroup} />
        </div>
      </div>
    </a>
  );
}

function MaximalistContactDesktop({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'e41a800be7'}
      data-figma="2017:41649"
      data-name="Maximalist   ·   Contact   /   Desktop"
    >
      <div className="ec01c78ce3" data-figma="2017:41650" data-name="Rule" />
      <div className="ec1c48be30" data-figma="2017:41651" data-name="Brand / Home">
        <p className="eee597e783" data-figma="2017:41652">
          <Copy message="footerAddress" />
        </p>
      </div>
      <button
        className="eabf2f133b"
        data-figma="2017:41653"
        aria-label="Lincoyán 877, Concepción"
        type="button"
        data-action="directions"
      >
        <p className="eb5c94db91">
          <Copy message="footerHours" />
        </p>
      </button>
      <button
        className="ef53967189"
        data-figma="2017:41655"
        aria-label={translate('storeDirections')}
        type="button"
        data-action="directions"
      >
        <p className="eb1fd38640">
          <Copy message="footerDirections" />
        </p>
        <p className="e47bb5c7e9">
          <Copy message="footerWhatsApp" />
        </p>
      </button>
      <button
        className="ef9b005fb3"
        data-figma="2017:41657"
        aria-label="WhatsApp +56 9 9929 5569 ↗"
        type="button"
        data-action="whatsapp"
      >
        <p className="e63354504e">
          <Copy message="footerInstagram" />
        </p>
      </button>
      <a
        className="e9a535fd39"
        href="https://instagram.com/conce.outlet"
        data-figma="2017:41659"
        target="_blank"
        rel="noopener noreferrer"
        data-name="Instagram"
      >
        <p className="e80cd84d5c" data-figma="2017:41660">
          <Copy message="footerTikTok" />
        </p>
      </a>
      <a
        className="e4ebccf1ed"
        href="https://tiktok.com/@conceoutlet"
        data-figma="2017:41662"
        target="_blank"
        rel="noopener noreferrer"
        data-name="TikTok"
      >
        <p className="e80cd84d5c" data-figma="2017:41663">
          <Copy message="footerFacebook" />
        </p>
      </a>
      <a
        className="e02dc789de"
        href="https://facebook.com/conceoutlet"
        data-figma="2017:41665"
        target="_blank"
        rel="noopener noreferrer"
        data-name="Facebook"
      >
        <p className="e80cd84d5c" data-figma="2017:41666">
          <Copy message="footerPrivacy" />
        </p>
      </a>
      <div className="e8bcaf3543" data-figma="2017:41668" data-name="Rule" />
      <button
        className="e50658d6d6"
        data-figma="2017:41669"
        data-name="Site/91 Privacy"
        aria-label={translate('privacy')}
        type="button"
        data-action="privacy"
      >
        <p className="ecdb61ba41" data-figma="2017:41670">
          <Copy message="footerCopyright" />
        </p>
      </button>
      <p className="e527c32d1f" data-figma="2017:41672">
        <Copy message="footerInquiry" />
      </p>
      <button
        data-press="paper"
        data-size="compact"
        className="e3b9422304"
        data-figma="2017:41674"
        data-name="Store / V2 / Collection / Quick inquiry"
        aria-label={translate('quickInquiry')}
        type="button"
        data-action="quick"
      >
        <p className="e0cef965e7" data-figma="2017:41675">
          <Copy message="footerCredit" />
        </p>
      </button>
      <PrimaryDaniSignature className="ebab6f1ef3" />
      <button
        className="e74f61d018"
        data-figma="2054:56582"
        data-name="Glyph / whatsapp"
        aria-label={translate('whatsAppIcon')}
        type="button"
        data-action="whatsapp"
      >
        <div className="e06658ad98" data-figma="I2054:56582;2052:53608" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </button>
    </div>
  );
}

export default function DesktopFooter() {
  return (
    <div className="e37164d85a" data-figma="13:289" data-name="Store, social links and privacy">
      <MaximalistContactDesktop className="e9d86d3876" />
      <MaximalistBackToTop className="e36366bbc3" />
    </div>
  );
}
