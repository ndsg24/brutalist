import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { PanoramicSource } from '../panoramic-images';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgStreetwearPhoto = '/design/streetwear-photo-c286179fe32cc456.webp';
const imgHoodiePhoto = '/design/hoodie-photo-8d2bba7a97444821.webp';
const imgFootwearPhoto = '/design/footwear-photo-b18ec02af87da745.webp';
const imgWhatsapp = '/design/whatsapp-964c53ff3c2b81b1.svg';

export default function DesktopDarkCollections() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e17db8132b" data-figma="39:5521" data-name="Editorial selection">
      <p className="e5191275bb" data-figma="39:5522">
        <Copy message="chooseCollection" />
      </p>
      <p className="ee56654049" data-figma="39:5523">
        <Copy message="samplePhotos" />
      </p>
      <Link
        className="e10197327e"
        data-figma="39:5524"
        data-name="Photo / Streetwear"
        aria-label={translate('streetwearPhoto')}
        href={publicLinks.clothingCatalog}
      >
        <picture>
          <PanoramicSource photo="jeans" sizes="min(36vw, 1310px)" />
          <source
            media="(min-width:1441px)"
            srcSet="/design/reel-dxwy-pc-ixn3g-d8d67fa6da9cacda.png"
          />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgStreetwearPhoto}
          />
        </picture>
      </Link>
      <Link
        className="e7062b99db"
        data-figma="39:5525"
        data-name="Photo / Hoodies"
        aria-label={translate('hoodiePhoto')}
        href={publicLinks.clothingCatalog}
      >
        <picture>
          <PanoramicSource photo="hoodie" sizes="min(23vw, 850px)" />
          <source
            media="(min-width:1441px)"
            srcSet="/design/reference-photo3-a0985bfeba286626.png"
          />
          <img loading="lazy" decoding="async" alt="" className="ea179b8695" src={imgHoodiePhoto} />
        </picture>
      </Link>
      <Link
        className="eb0c8e30f2"
        data-figma="39:5526"
        data-name="Photo / Footwear"
        aria-label={translate('footwearPhoto')}
        href={publicLinks.footwearCatalog}
      >
        <picture>
          <PanoramicSource photo="shoes" sizes="min(23vw, 850px)" />
          <source media="(min-width:1441px)" srcSet="/design/reel-dy-gpbcdt-b60a8adbd9bf77aa.png" />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgFootwearPhoto}
          />
        </picture>
      </Link>
      <Link
        className="e3bed3b53c"
        data-figma="39:5527"
        aria-label="JEANS"
        href={publicLinks.clothingCatalog}
      >
        <p data-print-caption="" className="e60e09baf6">
          JEANS
        </p>
      </Link>
      <Link
        className="e47066d332"
        data-figma="39:5528"
        aria-label={translate('hoodiesHeading')}
        href={publicLinks.clothingCatalog}
      >
        <p data-print-caption="" className="e0d87556e2">
          <Copy message="hoodies" />
        </p>
      </Link>
      <Link
        className="ee6413a9d2"
        data-figma="39:5529"
        aria-label={translate('footwearHeading')}
        href={publicLinks.footwearCatalog}
      >
        <p data-print-caption="" className="e0d87556e2">
          <Copy message="shoes" />
        </p>
      </Link>
      <button
        data-press="text"
        className="e50b268de2"
        data-figma="39:5530"
        aria-label={translate('requestPhotos')}
        type="button"
        data-action="whatsapp"
      >
        <p className="ee0a7c1461">
          <Copy message="requestPhotos" />
        </p>
      </button>
      <div className="e4eb297118" data-figma="2056:58574" data-name="Glyph / whatsapp · 39:5530">
        <div className="e053bd38fd" data-figma="I2056:58574;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
