'use client';

import { useTranslation } from 'react-i18next';
import {
  CoverTitle,
  CoverPhoto,
  CatalogAction,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/views/proposals/cover-elements';
import { StoreMap, directionsUrl } from '@conce/storefront/views/proposals/store-map';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const { t: t } = useTranslation('directions');
  const { t: art } = useTranslation('artwork');

  return (
    <section className="proposal-hero visit-cover">
      <div className="visit-scene">
        <CoverPhoto design="in-store" />
        <div className="address-sign">
          <small className="eyebrow">{t('wholesaleGoods')} / Concepción</small>
          <CoverTitle design="in-store" />
          <strong>Lincoyán 877</strong>
        </div>
      </div>
      <StoreMap />
      <div className="wide-index">
        <CollectionIndex onOpen={onOpen} />
      </div>
      <div className="store-hours">
        <h2>{t('hours')}</h2>
        <p>{art('openingHours')}</p>
        <div className="cover-actions">
          <a href={directionsUrl} className="proposal-button">
            {art('directions')}
          </a>
          <CatalogAction />
        </div>
      </div>
    </section>
  );
}
