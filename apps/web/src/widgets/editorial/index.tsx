'use client';

import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import { useState, type MouseEvent } from 'react';

import links from '@/shared/locales/public-links.json';
import { useEditorialMotion } from './use-editorial-motion';
import { useRackMotion } from './use-rack-motion';
import { BrandGroup } from './brand-tag';
import { BrandNavigation, useBrandNavigation } from './brand-navigation';
import { Masthead } from './masthead';
import { Campaign } from './campaign';
import { ArtworkSection } from './ui/templates/artwork-section';
import { sections } from './sections';
import { usePreferences } from '@/features/preferences';
import { LazyInquiry } from '@/features/inquiry/lazy-inquiry';
import './editorial.css';
import './layout.css';
import './panoramic.css';
import './desktop-sections.css';
import './panoramic-brands.css';
import './panoramic-spread.css';
import './editorial-motion.css';
import './section-motion.css';
import './screenprint.css';
import './section-materials.css';

const CollectionSelection = dynamic(
  () => import('./collection-selection').then((module) => module.CollectionSelection),
  { ssr: false },
);

const CommunityReelPlayer = dynamic(
  () => import('./community-reels').then((module) => module.CommunityReelPlayer),
  { ssr: false },
);

export function Editorial() {
  const { t: translate } = useTranslation('common');

  const { dark, language } = usePreferences();
  const [modal, setModal] = useState('');
  const [brandGroup, setBrandGroup] = useState(0);

  const darkArt = dark && language !== 'es';
  const editorialRef = useEditorialMotion(darkArt);
  const rackRef = useRackMotion(brandGroup, darkArt);
  const navigation = useBrandNavigation(rackRef, setBrandGroup, Boolean(modal));

  function handleActionClick(event: MouseEvent<HTMLElement>) {
    const control = (event.target as HTMLElement).closest<HTMLElement>('a,button');

    if (!control || control.tagName === 'A') {
      return;
    }

    const action = control.dataset.action || '';

    if (action.startsWith('tag-range-')) {
      navigation.select(Math.floor((Number(action.match(/\d+/)?.[0]) - 1) / 4));

      return;
    }

    if (action === 'directions') {
      window.open(
        'https://www.google.com/maps/search/?api=1&query=Lincoy%C3%A1n+877+Concepci%C3%B3n',
        '_blank',
        'noopener,noreferrer',
      );

      return;
    }

    if (action) {
      setModal(action);
    }
  }

  return (
    <>
      <BrandNavigation.Provider value={navigation}>
        <BrandGroup.Provider value={brandGroup}>
          <main
            ref={editorialRef}
            className="editorial"
            onClick={handleActionClick}
            aria-label="Conce Outlet"
          >
            <h1 className="sr-only">{translate('pageTitle')}</h1>
            <section id="home" className="editorial-section" aria-label={translate('header')}>
              <span className="public-anchor" id={links.anchors.home} aria-hidden="true" />
              <div className="editorial-frame">
                <Masthead />
              </div>
            </section>
            <section
              id="campaign"
              className="editorial-section"
              aria-label={translate('bulkPurchase')}
            >
              <span className="public-anchor" id={links.anchors.campaign} aria-hidden="true" />
              <div className="editorial-frame">
                <div className="art">
                  <Campaign />
                </div>
              </div>
            </section>
            {sections.map((section) => (
              <ArtworkSection
                key={section.id}
                section={section}
                dark={darkArt}
                sectionRef={section.id === 'brands' ? rackRef : undefined}
                brandGroup={section.id === 'brands' ? brandGroup : undefined}
              />
            ))}
          </main>
        </BrandGroup.Provider>
      </BrandNavigation.Provider>
      {modal.startsWith('reel:') ? (
        <CommunityReelPlayer
          key={modal}
          id={modal.slice('reel:'.length)}
          onClose={() => setModal('')}
        />
      ) : modal.startsWith('sizes:') ? (
        <CollectionSelection
          footwear={modal === 'sizes:footwear'}
          onClose={() => setModal('')}
          onConsult={(lines) => setModal('inquire:' + lines.join(', '))}
        />
      ) : (
        modal && <LazyInquiry key={modal} intent={modal} onClose={() => setModal('')} />
      )}
    </>
  );
}
