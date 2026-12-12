'use client';

import { useTranslation } from 'react-i18next';
import {
  CoverTitle,
  CoverPhoto,
  CatalogAction,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/shared/ui/molecules/proposal-cover';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const { t: t } = useTranslation('directions');
  const { t: select } = useTranslation('selection');

  return (
    <section className="proposal-hero warehouse-cover">
      <div className="manifest">
        <small className="eyebrow">{t('supply')}</small>
        <CoverTitle design="brutalist" />
        <p>{select('minimum')}</p>
        <b className="lot-stamp">×6</b>
      </div>
      <CoverPhoto design="brutalist" />
      <div className="wide-index">
        <CollectionIndex onOpen={onOpen} />
      </div>
      <CatalogAction />
    </section>
  );
}
