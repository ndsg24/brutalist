'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import {
  CoverTitle,
  CoverPhoto,
  CatalogAction,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/views/proposals/cover-elements';
import { useStoreLinks } from '@conce/storefront/shared/designs/scope';
import { Photo } from '@conce/storefront/shared/ui/atoms/design-photo';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const links = useStoreLinks();
  const { t: t } = useTranslation('directions');
  const { t: select } = useTranslation('selection');

  return (
    <section className="proposal-hero selection-cover">
      <div className="cover-copy">
        <small className="eyebrow">
          {t('wholesaleGoods')} / {t('supply')}
        </small>
        <CoverTitle design="ecommerce" />
        <p>{select('minimum')}</p>
        <div className="cover-actions">
          <CatalogAction />
          <Link className="proposal-button outline" href={links.cart}>
            {t('list')}
          </Link>
        </div>
      </div>
      <div className="product-stage">
        <CoverPhoto design="ecommerce" />
        <div className="selection-swatches">
          {(['selection', 'catalog-shirt', 'catalog-denim'] as const).map((name, i) => (
            <Link
              key={name}
              href={i === 0 ? links.footwearCatalog : links.clothingCatalog}
              aria-label={select('lines', { returnObjects: true })[[3, 0, 1][i]]}
            >
              <Photo name={name} sizes="68px" />
            </Link>
          ))}
        </div>
      </div>
      <div className="wide-index">
        <CollectionIndex onOpen={onOpen} />
      </div>
    </section>
  );
}
