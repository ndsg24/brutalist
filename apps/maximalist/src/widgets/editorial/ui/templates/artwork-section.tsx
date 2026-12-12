import type { CSSProperties, Ref } from 'react';
import { useTranslation } from 'react-i18next';

import links from '@conce/storefront/shared/locales/public-links.json';
import type { sections } from '../../sections';

interface Props {
  section: (typeof sections)[number];
  dark: boolean;
  sectionRef?: Ref<HTMLElement>;
  brandGroup?: number;
}

export function ArtworkSection({ section, dark, sectionRef, brandGroup }: Props) {
  const { t: translate } = useTranslation('common');
  const { id, label, artwork, desktopHeight, mobileHeight } = section;
  const { Desktop, Mobile } = artwork[dark ? 'dark' : 'light'];

  return (
    <section
      data-section-entry=""
      id={id}
      ref={sectionRef}
      aria-label={translate(label)}
      data-brand-group={brandGroup}
      className="editorial-section"
      style={{ '--dh': desktopHeight, '--mh': mobileHeight } as CSSProperties}
    >
      <span className="public-anchor" id={links.anchors[id]} aria-hidden="true" />
      {['news', 'collections', 'purchase-guide'].includes(id) && (
        <span className="press-registration" aria-hidden="true" />
      )}
      <h2 className="sr-only">{translate(label)}</h2>
      <div className="editorial-frame">
        <div className="art desktop-art">
          <Desktop />
        </div>
        <div className="art mobile-art">
          <Mobile />
        </div>
      </div>
    </section>
  );
}
