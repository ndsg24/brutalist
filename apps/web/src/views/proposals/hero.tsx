'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { type DesignId } from '@/shared/designs/registry';
import { useDesign, useStoreLinks } from '@/shared/designs/scope';
import { coverPhotos, Photo, type PhotoName } from '@/shared/ui/atoms/design-photo';
import { StoreMap, directionsUrl } from './store-map';

type OpenAction = (intent: string) => void;

export function CollectionIndex({ onOpen, look = false }: { onOpen: OpenAction; look?: boolean }) {
  const { t } = useTranslation('campaign');
  const { t: selection } = useTranslation('selection');
  const names = look
    ? [1, 0, 3].map((i) => selection('lines', { returnObjects: true })[i])
    : t('names', { returnObjects: true });
  const design = useDesign();
  const photos: PhotoName[] = look
    ? ['jeans', 'catalog-shirt', 'shoes']
    : ['jeans', 'hoodie', design === 'ecommerce' ? 'selection' : 'shoes'];

  return (
    <div className="collection-index">
      {names.map((name, i) => (
        <button
          type="button"
          key={name}
          onClick={() => onOpen(i === 2 ? 'sizes:footwear' : 'sizes:clothing')}
        >
          <Photo name={photos[i]} sizes="(max-width: 700px) 28vw, 25vw" />
          <span>
            <small>0{i + 1} / 03</small>
            <strong>{name}</strong>
            <em>{t('sizes')} ↗</em>
          </span>
        </button>
      ))}
    </div>
  );
}

export function ProposalHero({ design, onOpen }: { design: DesignId; onOpen: OpenAction }) {
  const { t } = useTranslation('directions');
  const { t: art } = useTranslation('artwork');
  const { t: select } = useTranslation('selection');
  const links = useStoreLinks();
  const title = (
    <h1>
      {t(`${design}.first`)} <em>{t(`${design}.last`)}</em>
    </h1>
  );
  const photo = (
    <Photo
      name={coverPhotos[design]}
      priority
      className="cover-photo"
      sizes="(max-width: 700px) 100vw, (min-width: 2500px) 46vw, 56vw"
    />
  );
  const catalog = (
    <Link className="proposal-button" href={links.catalog}>
      {art('viewCatalog')} <span>↗</span>
    </Link>
  );
  const index = <CollectionIndex onOpen={onOpen} />;
  const wholesale = (
    <button className="proposal-button" onClick={() => onOpen('wholesale')}>
      {art('startOrder')} ↗
    </button>
  );
  const meta = <small className="eyebrow">{t('supply')}</small>;

  switch (design) {
    case 'brutalist':
      return (
        <section className="proposal-hero warehouse-cover">
          <div className="manifest">
            {meta}
            {title}
            <p>{select('minimum')}</p>
            <b className="lot-stamp">×6</b>
          </div>
          {photo}
          <div className="wide-index">{index}</div>
          {catalog}
        </section>
      );
    case 'ecommerce':
      return (
        <section className="proposal-hero selection-cover">
          <div className="cover-copy">
            <small className="eyebrow">
              {t('wholesaleGoods')} / {t('supply')}
            </small>
            {title}
            <p>{select('minimum')}</p>
            <div className="cover-actions">
              {catalog}
              <Link className="proposal-button outline" href={links.cart}>
                {t('list')}
              </Link>
            </div>
          </div>
          <div className="product-stage">
            {photo}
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
          <div className="wide-index">{index}</div>
        </section>
      );
    case 'minimalist':
      return (
        <section className="proposal-hero edition-cover">
          <div className="cover-copy">
            <small className="eyebrow">Concepción / Chile</small>
            {title}
            <p>{select('minimum')}</p>
            <Link className="editorial-link" href={links.catalog}>
              {t('viewCollection')} ↗
            </Link>
          </div>
          <div className="portrait-stage">
            {photo}
            <a href="#brands">{t('brands')} ↗</a>
          </div>
          <aside className="wide-index">
            <small className="eyebrow">{t('selection')} / 03</small>
            {index}
          </aside>
        </section>
      );
    case 'modern':
      return (
        <section className="proposal-hero orbit-cover">
          <div className="cover-copy">
            <small className="eyebrow">●　{t('wholesaleGoods')}</small>
            {title}
            <p>
              {t('modernLead')}
              <br />
              {select('minimum')}
            </p>
            <div className="cover-actions">
              {catalog}
              <a className="proposal-button outline" href="#brands">
                {t('brands')}
              </a>
            </div>
          </div>
          {photo}
          <aside className="wide-index">
            <h2>{t('modern.collections')}</h2>
            {index}
          </aside>
        </section>
      );
    case 'lookbook':
      return (
        <section className="proposal-hero look-cover">
          <figure>
            {photo}
            <figcaption>LOOK / 01</figcaption>
          </figure>
          <div className="look-index">
            <small className="eyebrow">01 / DENIM</small>
            {title}
            <CollectionIndex look onOpen={onOpen} />
            {catalog}
          </div>
          <div className="wide-index">{index}</div>
        </section>
      );
    case 'wholesale':
      return (
        <section className="proposal-hero dispatch-cover">
          {photo}
          <div className="dispatch-paper">
            {meta}
            <i className="barcode" aria-hidden="true" />
            {title}
            <p>
              {select('minimum')}
              <br />
              {select('delivery')}
            </p>
            <div className="wide-index">{index}</div>
            <div className="cover-actions">
              {wholesale}
              <Link href={links.catalog}>{art('viewCatalog')}</Link>
            </div>
          </div>
        </section>
      );
    case 'in-store':
      return (
        <section className="proposal-hero visit-cover">
          <div className="visit-scene">
            {photo}
            <div className="address-sign">
              <small className="eyebrow">{t('wholesaleGoods')} / Concepción</small>
              {title}
              <strong>Lincoyán 877</strong>
            </div>
          </div>
          <StoreMap />
          <div className="wide-index">{index}</div>
          <div className="store-hours">
            <h2>{t('hours')}</h2>
            <p>{art('openingHours')}</p>
            <div className="cover-actions">
              <a href={directionsUrl} className="proposal-button">
                {art('directions')}
              </a>
              {catalog}
            </div>
          </div>
        </section>
      );
  }
}
