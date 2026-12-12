import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';

const imgReferencePhoto = '/design/reference-photo-2d7454b9f7729d31.png';
const imgIconX = '/design/icon-x-f7558b45434666ff.svg';
const imgIconArrowUpRight = '/design/icon-arrow-up-right-2ee6a5307f514b41.svg';

export default function DesktopMenu() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e62ed17775" data-figma="61:10914" data-name="Full menu · Maximalist">
      <div className="e906f46f8d" data-figma="113:32691" data-name="Menu / Header / Maximalist">
        <div className="eeb8e61a8b" data-figma="113:32692" data-name="Brand / Maximalist">
          <p className="ecf5c2931e" data-figma="I113:32692;13:204">
            CONCE
          </p>
          <p className="e5a94b8a59" data-figma="I113:32692;13:205">
            .
          </p>
          <p className="e509691c7d" data-figma="I113:32692;13:206">
            OUTLET
          </p>
        </div>
        <a
          className="ea522d2b69"
          data-figma="113:32696"
          data-name="Home"
          aria-label={translate('home')}
          href="#home"
        ></a>
        <button
          className="e43fed9298"
          data-figma="113:32697"
          data-name="Close menu"
          aria-label={translate('closeMenu')}
          type="button"
          data-action="close-menu"
        >
          <div className="ef0a8f424f" data-figma="I113:32697;111:30948" data-name="Icon / x">
            <img alt="" className="e0b91ac6d0" src={imgIconX} />
          </div>
        </button>
      </div>
      <div className="e66d290157" data-figma="113:32714" data-name="Index / Maximalist">
        <div className="e4b4c8eff5" data-figma="I113:32714;112:31037" data-name="Link · cat">
          <p className="e5aff74f1b" data-figma="I113:32714;112:31038">
            {translate('catalog')}
          </p>
          <div
            className="ee6a874d24"
            data-figma="I113:32714;112:31039"
            data-name="Icon / arrow-up-right"
          >
            <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
          </div>
          <div className="e71c9b9d4e" data-figma="I113:32714;112:31042" data-name="Rule" />
        </div>
        <div className="e2caf167b0" data-figma="I113:32714;112:31043" data-name="Link · brands">
          <p className="e5aff74f1b" data-figma="I113:32714;112:31044">
            {translate('brands')}
          </p>
          <div
            className="ee6a874d24"
            data-figma="I113:32714;112:31045"
            data-name="Icon / arrow-up-right"
          >
            <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
          </div>
          <div className="e71c9b9d4e" data-figma="I113:32714;112:31048" data-name="Rule" />
        </div>
        <div className="e2cdade65d" data-figma="I113:32714;112:31049" data-name="Link · people">
          <p className="e5aff74f1b" data-figma="I113:32714;112:31050">
            {translate('community')}
          </p>
          <div
            className="ee6a874d24"
            data-figma="I113:32714;112:31051"
            data-name="Icon / arrow-up-right"
          >
            <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
          </div>
          <div className="e71c9b9d4e" data-figma="I113:32714;112:31054" data-name="Rule" />
        </div>
        <div className="eebe26f3bd" data-figma="I113:32714;112:31055" data-name="Link · story">
          <p className="e5aff74f1b" data-figma="I113:32714;112:31056">
            {translate('story')}
          </p>
          <div
            className="ee6a874d24"
            data-figma="I113:32714;112:31057"
            data-name="Icon / arrow-up-right"
          >
            <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
          </div>
          <div className="e71c9b9d4e" data-figma="I113:32714;112:31060" data-name="Rule" />
        </div>
        <div className="e9017a29b7" data-figma="I113:32714;112:31061" data-name="Link · buy">
          <p className="ed15b0f32d" data-figma="I113:32714;112:31062">
            {translate('wholesaleOrder')}
          </p>
          <div
            className="ee6a874d24"
            data-figma="I113:32714;112:31063"
            data-name="Icon / arrow-up-right"
          >
            <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
          </div>
          <div className="e71c9b9d4e" data-figma="I113:32714;112:31066" data-name="Rule" />
        </div>
        <div className="e5541fc05b" data-figma="I113:32714;112:31067" data-name="Photo / 7">
          <img alt="" className="ea179b8695" src={imgReferencePhoto} />
        </div>
        <div className="e2f6eff259" data-figma="I113:32714;112:31068" data-name="Link · help">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31069">
            {translate('purchaseGuide')}
          </p>
        </div>
        <div className="e22a76dec4" data-figma="I113:32714;112:31070" data-name="Link · stock">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31071">
            {translate('suppliers')}
          </p>
        </div>
        <div className="ef20dbd37e" data-figma="I113:32714;112:31072" data-name="Link · store">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31073">
            {translate('store')}
          </p>
        </div>
        <div className="e40e7d4c7f" data-figma="I113:32714;112:31074" data-name="Link · quick">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31075">
            {translate('quickInquiry')}
          </p>
        </div>
        <div className="e8b53175a2" data-figma="I113:32714;112:31076" data-name="Link · whats">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31077">
            {translate('contact')}
          </p>
        </div>
        <div className="e628936595" data-figma="I113:32714;112:31078" data-name="Link · list">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31079">
            {translate('myList')}
          </p>
        </div>
        <div className="e5a424acec" data-figma="I113:32714;112:31080" data-name="Link · home">
          <p className="eb5a5e8e51" data-figma="I113:32714;112:31081">
            {translate('home')}
          </p>
          <div
            className="ea44d0e533"
            data-figma="I113:32714;2102:61711"
            data-name="Active · Home"
          />
        </div>
      </div>
      <Link
        className="e57272f8c7"
        data-figma="113:32760"
        data-name="Open / cat"
        aria-label={translate('catalog')}
        href={publicLinks.routes.catalog}
      ></Link>
      <a
        className="e085713d87"
        data-figma="113:32761"
        data-name="Open / brands"
        aria-label={translate('brands')}
        href="#brands"
      ></a>
      <a
        className="e749500eca"
        data-figma="113:32762"
        data-name="Open / people"
        aria-label={translate('community')}
        href="#community"
      ></a>
      <a
        className="ecf4c806fa"
        data-figma="113:32763"
        data-name="Open / story"
        aria-label={translate('story')}
        href="#story"
      ></a>
      <a
        className="e2fee567b9"
        data-figma="113:32764"
        data-name="Open / buy"
        aria-label={translate('purchaseGuide')}
        href="#purchase-guide"
      ></a>
      <a
        className="eea8725765"
        data-figma="113:32765"
        data-name="Open / help"
        aria-label={translate('help')}
        href="#questions"
      ></a>
      <a
        className="e7fb9df821"
        data-figma="113:32766"
        data-name="Open / stock"
        aria-label={translate('suppliers')}
        href="#suppliers"
      ></a>
      <a
        className="eaa73a1842"
        data-figma="113:32767"
        data-name="Open / store"
        aria-label={translate('visitStore')}
        href="#store"
      ></a>
      <button
        className="ecfcefb5cf"
        data-figma="113:32768"
        data-name="Open / quick"
        aria-label={translate('quickInquiry')}
        type="button"
        data-action="quick"
      ></button>
      <button
        className="e9e30dfdca"
        data-figma="113:32769"
        data-name="Open / whats"
        aria-label="WhatsApp"
        type="button"
        data-action="whatsapp"
      ></button>
      <Link
        className="ec3a40e032"
        data-figma="113:32770"
        data-name="Open / list"
        aria-label={translate('myCart')}
        href={publicLinks.routes.cart}
      ></Link>
      <a
        className="e934306aff"
        data-figma="113:32771"
        data-name="Open / home"
        aria-label={translate('home')}
        href="#home"
      ></a>
    </div>
  );
}
