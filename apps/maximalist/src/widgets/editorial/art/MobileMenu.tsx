import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';

const imgIconArrowUpRight = '/design/icon-arrow-up-right-06d4375d89897856.svg';
const imgIconX = '/design/icon-x-1955e242af1683b6.svg';
const imgIconGlobe = '/design/icon-globe-a9e8039feaccef6c.svg';

function VerticalMaximalistNavigation({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'ef1c1d840a'}
      data-figma="112:30991"
      data-name="Explore / Maximalist / Vertical"
    >
      <div className="eb6474e4c8" data-figma="112:30992" data-name="Link · cat">
        <p className="ed4a002888" data-figma="112:30993">
          {translate('catalog')}
        </p>
        <div className="e4aa34da08" data-figma="112:30994" data-name="Icon / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:30997" data-name="Rule" />
      </div>
      <div className="eb0d61e308" data-figma="112:30998" data-name="Link · brands">
        <p className="ed4a002888" data-figma="112:30999">
          {translate('brands')}
        </p>
        <div className="e4aa34da08" data-figma="112:31000" data-name="Icon / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31003" data-name="Rule" />
      </div>
      <div className="e2e1bcf423" data-figma="112:31004" data-name="Link · people">
        <p className="ed4a002888" data-figma="112:31005">
          {translate('community')}
        </p>
        <div className="e4aa34da08" data-figma="112:31006" data-name="Icon / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31009" data-name="Rule" />
      </div>
      <div className="e0bab48621" data-figma="112:31010" data-name="Link · story">
        <p className="ed4a002888" data-figma="112:31011">
          {translate('story')}
        </p>
        <div className="e4aa34da08" data-figma="112:31012" data-name="Icon / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31015" data-name="Rule" />
      </div>
      <div className="e9ef8564ae" data-figma="112:31016" data-name="Link · buy">
        <p className="ea576b8a0e" data-figma="112:31017">
          {translate('wholesaleOrder')}
        </p>
        <div className="e4aa34da08" data-figma="112:31018" data-name="Icon / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31021" data-name="Rule" />
      </div>
      <div className="e25b7d4b0c" data-figma="112:31022" data-name="Link · help">
        <p className="ea045e3123" data-figma="112:31023">
          {translate('purchaseGuide')}
        </p>
      </div>
      <div className="e7911d791c" data-figma="112:31024" data-name="Link · stock">
        <p className="ea045e3123" data-figma="112:31025">
          {translate('suppliers')}
        </p>
      </div>
      <div className="e72aef9acb" data-figma="112:31026" data-name="Link · store">
        <p className="ea045e3123" data-figma="112:31027">
          {translate('store')}
        </p>
      </div>
      <div className="eee5d5db43" data-figma="112:31028" data-name="Link · quick">
        <p className="ea045e3123" data-figma="112:31029">
          {translate('quickInquiry')}
        </p>
      </div>
      <div className="eefedb452c" data-figma="112:31030" data-name="Link · whats">
        <p className="ea045e3123" data-figma="112:31031">
          {translate('contact')}
        </p>
      </div>
      <div className="e88e5b2eb7" data-figma="112:31032" data-name="Link · list">
        <p className="ea045e3123" data-figma="112:31033">
          {translate('myList')}
        </p>
      </div>
      <div className="e5f9531437" data-figma="112:31034" data-name="Link · home">
        <p className="ea045e3123" data-figma="112:31035">
          {translate('home')}
        </p>
        <div className="ed8bc46781" data-figma="2102:61707" data-name="Active · Home" />
      </div>
    </div>
  );
}

export default function MobileMenu() {
  const { t: translate, i18n } = useTranslation('common');

  return (
    <div className="e62ed17775" data-figma="61:19548" data-name="Full menu · Maximalist">
      <div className="e064a7a65d" data-figma="113:32815" data-name="Menu / Header / Maximalist">
        <div className="e6dc313646" data-figma="113:32816" data-name="Brand / Maximalist">
          <p className="ee90671e43" data-figma="I113:32816;13:204">
            CONCE
          </p>
          <p className="e01610a826" data-figma="I113:32816;13:205">
            .
          </p>
          <p className="ed20f5ae1c" data-figma="I113:32816;13:206">
            OUTLET
          </p>
        </div>
        <a
          className="e7233977da"
          data-figma="113:32820"
          data-name="Home"
          aria-label={translate('home')}
          href="#home"
        ></a>
        <button
          className="eb9db7ad1d"
          data-figma="113:32821"
          data-name="Close menu"
          aria-label={translate('closeMenu')}
          type="button"
          data-action="close-menu"
        >
          <div className="ee6696a011" data-figma="I113:32821;111:30948" data-name="Icon / x">
            <img alt="" className="e0b91ac6d0" src={imgIconX} />
          </div>
        </button>
        <div className="e4a1ae67a8" data-figma="113:32825" data-name="Controls / Maximalist">
          <button
            className="eb986e7640"
            data-figma="I113:32825;111:30923"
            data-name="Language"
            aria-label={i18n.language.toUpperCase()}
            type="button"
            data-action="language"
          >
            <div className="ef6e8c76a5" data-figma="I113:32825;111:30924" data-name="Band" />
            <div className="e3a343e1c7" data-figma="I113:32825;111:30925" data-name="Icon / globe">
              <img alt="" className="e0b91ac6d0" src={imgIconGlobe} />
            </div>
            <p className="e63aff5d1c" data-figma="I113:32825;111:30929">
              {i18n.language.toUpperCase()}
            </p>
          </button>
        </div>
      </div>
      <VerticalMaximalistNavigation className="e77ddbe0be" />
      <Link
        className="e1c1bc47c1"
        data-figma="113:32883"
        data-name="Open / cat"
        aria-label={translate('catalog')}
        href={publicLinks.routes.catalog}
      ></Link>
      <a
        className="ef3cfef4aa"
        data-figma="113:32884"
        data-name="Open / brands"
        aria-label={translate('brands')}
        href="#brands"
      ></a>
      <a
        className="e108a0580b"
        data-figma="113:32885"
        data-name="Open / people"
        aria-label={translate('community')}
        href="#community"
      ></a>
      <a
        className="e1844ecf88"
        data-figma="113:32886"
        data-name="Open / story"
        aria-label={translate('story')}
        href="#story"
      ></a>
      <a
        className="e28b5a3f8e"
        data-figma="113:32887"
        data-name="Open / buy"
        aria-label={translate('purchaseGuide')}
        href="#purchase-guide"
      ></a>
      <a
        className="efaa95aa09"
        data-figma="113:32888"
        data-name="Open / help"
        aria-label={translate('help')}
        href="#questions"
      ></a>
      <a
        className="e47ce28faf"
        data-figma="113:32889"
        data-name="Open / stock"
        aria-label={translate('suppliers')}
        href="#suppliers"
      ></a>
      <a
        className="ead706a68e"
        data-figma="113:32890"
        data-name="Open / store"
        aria-label={translate('visitStore')}
        href="#store"
      ></a>
      <button
        className="e66a76bde9"
        data-figma="113:32891"
        data-name="Open / quick"
        aria-label={translate('quickInquiry')}
        type="button"
        data-action="quick"
      ></button>
      <button
        className="e64a73eea4"
        data-figma="113:32892"
        data-name="Open / whats"
        aria-label="WhatsApp"
        type="button"
        data-action="whatsapp"
      ></button>
      <Link
        className="e33dd6dc4c"
        data-figma="113:32893"
        data-name="Open / list"
        aria-label={translate('myCart')}
        href={publicLinks.routes.cart}
      ></Link>
      <a
        className="e81bd1171d"
        data-figma="113:32894"
        data-name="Open / home"
        aria-label={translate('home')}
        href="#home"
      ></a>
    </div>
  );
}
