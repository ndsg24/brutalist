'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import {
  CoverTitle,
  CoverPhoto,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/views/proposals/cover-elements';
import { useStoreLinks } from '@conce/storefront/shared/designs/scope';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const links = useStoreLinks();
  const { t: t } = useTranslation('directions');
  const { t: select } = useTranslation('selection');

  return (
    <section className="proposal-hero edition-cover">
      <div className="cover-copy">
        <small className="eyebrow">Concepción / Chile</small>
        <CoverTitle design="minimalist" />
        <p>{select('minimum')}</p>
        <Link className="editorial-link" href={links.catalog}>
          {t('viewCollection')} ↗
        </Link>
      </div>
      <div className="portrait-stage">
        <CoverPhoto design="minimalist" />
        <a href="#brands">{t('brands')} ↗</a>
      </div>
      <aside className="wide-index">
        <small className="eyebrow">{t('selection')} / 03</small>
        <CollectionIndex onOpen={onOpen} />
      </aside>
    </section>
  );
}
