import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { CollectionPrint } from './ui/molecules/collection-print';
import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { PanoramicSource, panoramicMedia, type PanoramicPhoto } from './panoramic-images';
import './campaign.css';
import './campaign-ultrawide.css';

const collections: { photo: PanoramicPhoto; group: string }[] = [
  { photo: 'print-jeans', group: 'clothing' },
  { photo: 'print-hoodie', group: 'clothing' },
  { photo: 'print-shoes', group: 'footwear' },
];

export function Campaign() {
  const { t, i18n } = useTranslation('campaign');
  const lang = i18n.language;
  const names = t('names', { returnObjects: true });

  return (
    <div className="campaign" lang={lang} data-name="Campaign / Bulk purchase">
      <div className="campaign-copy">
        <p className="campaign-eyebrow">{t('eyebrow')}</p>
        <h2 className="campaign-heading">
          <span>{t('first')}</span>
          <span>{t('last')}</span>
        </h2>
        <p className="campaign-description">
          {t('description')}
          <span>{t('shipping')}</span>
        </p>
        <div className="campaign-actions">
          <Link href={publicLinks.routes.catalog} data-press="primary" className="campaign-catalog">
            {t('catalog')}
            <Image src="/design/campaign-catalog-arrow.svg" alt="" width={25} height={25} />
          </Link>
          <button
            data-press="secondary"
            className="campaign-action"
            type="button"
            aria-label={t('action')}
            data-action="whatsapp"
          >
            <picture>
              <source media={panoramicMedia} srcSet="/design/campaign-whatsapp.svg" />
              <img src="/design/whatsapp-330f1c06b5540c8f.svg" alt="" width={18} height={18} />
            </picture>
            <span className="campaign-action-label">{t('action')}</span>
            <span className="campaign-action-short">WhatsApp</span>
          </button>
        </div>
      </div>
      <div className="campaign-photo" data-name="Photo / Campaign">
        <div className="campaign-image">
          <div className="campaign-plate">
            <picture className="campaign-exposure">
              <PanoramicSource photo="campaign" sizes="min(68vw, 130vh, 1920px)" />
              <source
                type="image/webp"
                srcSet="/design/campaign-640.webp 640w, /design/campaign-800.webp 800w, /design/campaign-960.webp 960w, /design/campaign-1200.webp 1200w, /design/campaign-1920.webp 1920w, /design/campaign-3200.webp 3200w"
                sizes="(min-width: 440px) and (max-width: 559px) and (max-height: 520px) and (min-aspect-ratio: 6/5) calc(100vw - 322px), (max-width: 559px) calc(100vw - 32px), (max-width: 799px) and (max-aspect-ratio: 4/5) calc(100vw - 32px), 58vw"
              />
              <img
                src="/design/reference-photo-2d7454b9f7729d31.png"
                alt=""
                width={1200}
                height={800}
                data-route-cover=""
                fetchPriority="high"
                loading="eager"
              />
            </picture>
          </div>
        </div>
        <button
          data-press="stamp"
          className="campaign-stamp"
          data-name="Campaign stamp"
          data-action="wholesale"
          type="button"
        >
          <b className="stamp-ink">{t('stamp')}</b>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <nav className="campaign-collections" aria-label={t('categories')}>
        {collections.map(({ photo, group }, i) => (
          <CollectionPrint key={photo} photo={photo} group={group} name={names[i]} index={i} />
        ))}
      </nav>
    </div>
  );
}
