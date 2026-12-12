'use client';

import {
  CoverTitle,
  CoverPhoto,
  CatalogAction,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/views/proposals/cover-elements';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  return (
    <section className="proposal-hero look-cover">
      <figure>
        <CoverPhoto design="lookbook" />
        <figcaption>LOOK / 01</figcaption>
      </figure>
      <div className="look-index">
        <small className="eyebrow">01 / DENIM</small>
        <CoverTitle design="lookbook" />
        <CollectionIndex look onOpen={onOpen} />
        <CatalogAction />
      </div>
      <div className="wide-index">
        <CollectionIndex onOpen={onOpen} />
      </div>
    </section>
  );
}
