'use client';

import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { filterProducts, type Product } from '@conce/commerce';

import { ProductCard } from './ui/organisms/product-card';
import { Button } from '@/shared/ui/atoms/button';
import publicLinks from '@/shared/locales/public-links.json';
import { categoryValues } from '@/entities/catalog';
import { pagesBase } from '@/shared/i18n/static-language';
import { FilterSelect } from '@/shared/ui/filter-select';
import { StoreBar } from './ui/organisms/store-bar';

export function Catalog({
  items,
  initialCategory = '',
}: {
  items: readonly Product[];
  initialCategory?: '' | keyof typeof categoryValues;
}) {
  const { t: translate } = useTranslation('common');

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState('');
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const surface = hero.current;

    if (!surface) {
      return;
    }

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(surface, { '--catalog-cut': '100%' }, { '--catalog-cut': '0%', duration: 0.38 })
        .from(
          surface.querySelector('h1'),
          {
            x: -8,
            textShadow: '3px 0 #171719',
            duration: 0.32,
            clearProps: 'transform,textShadow',
          },
          0,
        );
    });

    return () => media.revert();
  }, []);
  const results = filterProducts(items, {
    category: category ? categoryValues[category] : undefined,
    brand,
    size,
  });

  return (
    <main className="store">
      <StoreBar />
      <section ref={hero} className="catalog-hero">
        <picture className="catalog-cover">
          <source
            media="(min-width: 3001px) and (min-aspect-ratio: 21/9)"
            srcSet="/design/panoramic/catalog-rail-2040.webp, /design/panoramic/catalog-rail-4080.webp 2x"
          />
          <source
            media="(min-width: 1600px) and (min-aspect-ratio: 21/9)"
            srcSet="/design/panoramic/catalog-rail-1200.webp, /design/panoramic/catalog-rail-4080.webp 2x"
          />
          <img
            src="/design/collection-photo-ff53db7bd876758a.png"
            alt=""
            data-route-cover=""
            fetchPriority="high"
          />
        </picture>
        <h1>{translate('newArrivals')}</h1>
        <p>{translate('examplePrices')}</p>
      </section>
      <div className="catalog-body">
        <div className="filters" role="group" aria-label={translate('catalogFilters')}>
          <h2 className="filters-title">{translate('filterCatalog')}</h2>
          {pagesBase && (
            <noscript>
              <nav className="static-languages" aria-label={translate('chooseCategory')}>
                <Link href={publicLinks.routes.catalog}>{translate('allCategories')}</Link>
                <Link href={publicLinks.clothingCatalog}>{translate('clothing')}</Link>
                <Link href={publicLinks.footwearCatalog}>{translate('footwear')}</Link>
              </nav>
            </noscript>
          )}
          {(['', 'clothing', 'footwear'] as const).map((k) => (
            <Button
              variant="utility"
              key={k}
              aria-pressed={category === k}
              onClick={() => setCategory(k)}
            >
              {k ? translate(k) : translate('allCategories')}
            </Button>
          ))}
          <FilterSelect
            label={translate('brand')}
            value={brand}
            onChange={setBrand}
            options={items.map((p) => p.brand)}
          />
          <FilterSelect
            label={translate('size')}
            value={size}
            onChange={setSize}
            options={items.flatMap((p) => p.sizes)}
          />
          <span>{translate('chooseProducts')}</span>
        </div>
        <section aria-label={translate('products')} className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.sku} product={p} index={items.indexOf(p)} sizeFilter={size} />
          ))}
        </section>
        {!results.length && (
          <p className="no-results" role="status">
            {translate('noMatchingProducts')}{' '}
            <Button
              variant="utility"
              onClick={() => {
                setBrand('');
                setSize('');
                setCategory('');
              }}
            >
              {translate('clearFilters')}
            </Button>
          </p>
        )}
        <div className="catalog-end">
          <p>{translate('cartQuantityHint')}</p>
          <Link className="primary" href={publicLinks.routes.cart}>
            {translate('viewCart')}
          </Link>
        </div>
      </div>
    </main>
  );
}
