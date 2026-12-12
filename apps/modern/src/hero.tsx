'use client';

import { useTranslation } from 'react-i18next';
import {
  CoverTitle,
  CoverPhoto,
  CatalogAction,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/views/proposals/cover-elements';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const { t: t } = useTranslation('directions');
  const { t: select } = useTranslation('selection');

  return (
    <section className="proposal-hero orbit-cover">
      <div className="cover-copy">
        <small className="eyebrow">●　{t('wholesaleGoods')}</small>
        <CoverTitle design="modern" />
        <p>
          {t('modernLead')}
          <br />
          {select('minimum')}
        </p>
        <div className="cover-actions">
          <CatalogAction />
          <a className="proposal-button outline" href="#brands">
            {t('brands')}
          </a>
        </div>
      </div>
      <CoverPhoto design="modern" />
      <aside className="wide-index">
        <h2>{t('modern.collections')}</h2>
        <CollectionIndex onOpen={onOpen} />
      </aside>
    </section>
  );
}
