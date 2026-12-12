import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgStreetwearPhoto = '/design/streetwear-photo-c286179fe32cc456-mobile.webp';
const imgHoodiePhoto = '/design/hoodie-photo-8d2bba7a97444821-mobile.webp';
const imgFootwearPhoto = '/design/footwear-photo-b18ec02af87da745-mobile.webp';
const imgWhatsapp = '/design/whatsapp-5d8a9b6925a0ea8f.svg';

export default function MobileCollections() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e732c69db5" data-figma="13:322" data-name="Editorial selection">
      <p className="e81f29151e" data-figma="13:323">
        <Copy message="chooseCollection" />
      </p>
      <p className="e959967018" data-figma="13:324">
        <Copy message="samplePhotos" />
      </p>
      <Link
        className="ee62ae6102"
        data-figma="13:325"
        data-name="Photo / Streetwear"
        aria-label={translate('streetwearPhoto')}
        href={publicLinks.clothingCatalog}
      >
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          src={imgStreetwearPhoto}
        />
      </Link>
      <Link
        className="e3860fd3c5"
        data-figma="13:326"
        data-name="Photo / Hoodies"
        aria-label={translate('hoodiePhoto')}
        href={publicLinks.clothingCatalog}
      >
        <img loading="lazy" decoding="async" alt="" className="ea179b8695" src={imgHoodiePhoto} />
      </Link>
      <Link
        className="ec0504ab2a"
        data-figma="13:327"
        data-name="Photo / Footwear"
        aria-label={translate('footwearPhoto')}
        href={publicLinks.footwearCatalog}
      >
        <img loading="lazy" decoding="async" alt="" className="ea179b8695" src={imgFootwearPhoto} />
      </Link>
      <Link
        className="e80f76dfe4"
        data-figma="13:328"
        aria-label="JEANS"
        href={publicLinks.clothingCatalog}
      >
        <p data-print-caption="" className="e3c8c25a20">
          JEANS
        </p>
      </Link>
      <Link
        className="e050ae2618"
        data-figma="13:329"
        aria-label={translate('hoodiesHeading')}
        href={publicLinks.clothingCatalog}
      >
        <p data-print-caption="" className="e446dfbac7">
          <Copy message="hoodies" />
        </p>
      </Link>
      <Link
        className="ee2cd8a50b"
        data-figma="13:330"
        aria-label={translate('footwearHeading')}
        href={publicLinks.footwearCatalog}
      >
        <p data-print-caption="" className="e446dfbac7">
          <Copy message="shoes" />
        </p>
      </Link>
      <button
        data-press="text"
        className="ea1de550cf"
        data-figma="13:331"
        aria-label={translate('requestPhotos')}
        type="button"
        data-action="whatsapp"
      >
        <p className="e1d2597261">
          <Copy message="compactPhotoRequest" />
        </p>
      </button>
      <div className="e64d9b566c" data-figma="2056:58550" data-name="Glyph / whatsapp · 13:331">
        <div className="e763a8ef1b" data-figma="I2056:58550;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
