import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgStreetwearPhoto = '/design/streetwear-photo-c286179fe32cc456-mobile.webp';
const imgHoodiePhoto = '/design/hoodie-photo-8d2bba7a97444821-mobile.webp';
const imgFootwearPhoto = '/design/footwear-photo-b18ec02af87da745-mobile.webp';
const imgWhatsapp = '/design/whatsapp-5d8a9b6925a0ea8f.svg';

export default function MobileDarkCollections() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e17db8132b" data-figma="39:5644" data-name="Editorial selection">
      <p className="e61c392fba" data-figma="39:5645">
        <Copy message="chooseCollection" />
      </p>
      <p className="efb673602d" data-figma="39:5646">
        <Copy message="samplePhotos" />
      </p>
      <Link
        className="ee62ae6102"
        data-figma="39:5647"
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
        data-figma="39:5648"
        data-name="Photo / Hoodies"
        aria-label={translate('hoodiePhoto')}
        href={publicLinks.clothingCatalog}
      >
        <img loading="lazy" decoding="async" alt="" className="ea179b8695" src={imgHoodiePhoto} />
      </Link>
      <Link
        className="ec0504ab2a"
        data-figma="39:5649"
        data-name="Photo / Footwear"
        aria-label={translate('footwearPhoto')}
        href={publicLinks.footwearCatalog}
      >
        <img loading="lazy" decoding="async" alt="" className="ea179b8695" src={imgFootwearPhoto} />
      </Link>
      <Link
        className="e8d90e4982"
        data-figma="39:5650"
        aria-label="JEANS"
        href={publicLinks.clothingCatalog}
      >
        <p data-print-caption="" className="e3c8c25a20">
          JEANS
        </p>
      </Link>
      <button
        className="e0898566c7"
        data-figma="39:5651"
        aria-label={translate('hoodiesHeading')}
        type="button"
        data-action="quick"
      >
        <p data-print-caption="" className="e446dfbac7">
          <Copy message="hoodies" />
        </p>
      </button>
      <Link
        className="e0101a9b87"
        data-figma="39:5652"
        aria-label={translate('footwearHeading')}
        href={publicLinks.footwearCatalog}
      >
        <p data-print-caption="" className="e446dfbac7">
          <Copy message="shoes" />
        </p>
      </Link>
      <button
        data-press="text"
        className="e1f379ef57"
        data-figma="39:5653"
        aria-label={translate('requestPhotos')}
        type="button"
        data-action="whatsapp"
      >
        <p className="e627fa5da0">
          <Copy message="compactPhotoRequest" />
        </p>
      </button>
      <div className="e64d9b566c" data-figma="2056:58580" data-name="Glyph / whatsapp · 39:5653">
        <div className="e763a8ef1b" data-figma="I2056:58580;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
