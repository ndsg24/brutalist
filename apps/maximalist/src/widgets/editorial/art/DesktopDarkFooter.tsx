import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';
const imgGroup = '/design/group-85ed071f1cc2b097.svg';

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

export default function DesktopDarkFooter() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e37164d85a" data-figma="39:5576" data-name="Store, social links and privacy">
      <div
        className="e9d86d3876"
        data-figma="2017:41951"
        data-name="Maximalist   ·   Contact   /   Desktop"
      >
        <div className="ec01c78ce3" data-figma="I2017:41951;2017:41650" data-name="Rule" />
        <div className="ec1c48be30" data-figma="I2017:41951;2017:41651" data-name="Brand / Home">
          <p className="eee597e783" data-figma="I2017:41951;2017:41652">
            <Copy message="footerBrand" />
          </p>
        </div>
        <button
          className="eabf2f133b"
          data-figma="I2017:41951;2017:41653"
          aria-label="Lincoyán 877, Concepción"
          type="button"
          data-action="directions"
        >
          <p className="eb5c94db91">
            <Copy message="footerAddress" />
          </p>
        </button>
        <button
          className="ef53967189"
          data-figma="I2017:41951;2017:41655"
          aria-label={translate('storeDirections')}
          type="button"
          data-action="directions"
        >
          <p className="eb1fd38640">
            <Copy message="footerHours" />
          </p>
          <p className="e47bb5c7e9">
            <Copy message="footerDirections" />
          </p>
        </button>
        <button
          className="ef9b005fb3"
          data-figma="I2017:41951;2017:41657"
          aria-label="WhatsApp +56 9 9929 5569 ↗"
          type="button"
          data-action="whatsapp"
        >
          <p className="e63354504e">
            <Copy message="footerWhatsApp" />
          </p>
        </button>
        <a
          className="e9a535fd39"
          href="https://instagram.com/conce.outlet"
          data-figma="I2017:41951;2017:41659"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Instagram"
        >
          <p className="e80cd84d5c" data-figma="I2017:41951;2017:41660">
            <Copy message="footerInstagram" />
          </p>
        </a>
        <a
          className="e4ebccf1ed"
          href="https://tiktok.com/@conceoutlet"
          data-figma="I2017:41951;2017:41662"
          target="_blank"
          rel="noopener noreferrer"
          data-name="TikTok"
        >
          <p className="e80cd84d5c" data-figma="I2017:41951;2017:41663">
            <Copy message="footerTikTok" />
          </p>
        </a>
        <a
          className="e02dc789de"
          href="https://facebook.com/conceoutlet"
          data-figma="I2017:41951;2017:41665"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Facebook"
        >
          <p className="e80cd84d5c" data-figma="I2017:41951;2017:41666">
            <Copy message="footerFacebook" />
          </p>
        </a>
        <div className="e8bcaf3543" data-figma="I2017:41951;2017:41668" data-name="Rule" />
        <button
          className="e50658d6d6"
          data-figma="I2017:41951;2017:41669"
          data-name="Site/91 Privacy"
          aria-label={translate('privacy')}
          type="button"
          data-action="privacy"
        >
          <p className="ecdb61ba41" data-figma="I2017:41951;2017:41670">
            <Copy message="footerPrivacy" />
          </p>
        </button>
        <p className="e527c32d1f" data-figma="I2017:41951;2017:41672">
          <Copy message="footerCopyright" />
        </p>
        <button
          data-press="paper"
          data-size="compact"
          className="e3b9422304"
          data-figma="I2017:41951;2017:41674"
          data-name="Store / V2 / Collection / Quick inquiry"
          aria-label={translate('quickInquiry')}
          type="button"
          data-action="quick"
        >
          <p className="e0cef965e7" data-figma="I2017:41951;2017:41675">
            <Copy message="footerInquiry" />
          </p>
        </button>
        <a
          className="ebab6f1ef3"
          href="mailto:nelsondaniel.dev@gmail.com"
          data-figma="I2017:41951;2047:52650"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Web credit · Dani Silva"
        >
          <div className="ef9c4d8192" data-figma="I2017:41951;2047:52650;2046:52671">
            <p className="e43d42ce9c">
              <Copy message="footerCredit" />
            </p>
          </div>
          <div
            className="e2cf762618"
            data-figma="I2017:41951;2047:52650;2046:52672"
            data-name="Dani / Wordmark"
          >
            <div
              className="eb3f126780"
              data-figma="I2017:41951;2047:52650;2046:52673"
              data-name="Group"
            >
              <img alt="" className="e0b91ac6d0" src={imgGroup} />
            </div>
          </div>
        </a>
        <WhiteWhatsAppMark className="e74f61d018" />
      </div>
      <MaximalistBackToTop className="e36366bbc3" />
    </div>
  );
}
