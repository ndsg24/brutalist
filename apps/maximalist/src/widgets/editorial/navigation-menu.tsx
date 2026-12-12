import Image from 'next/image';
import Link from 'next/link';
import type { MouseEventHandler } from 'react';
import { useTranslation } from 'react-i18next';

import { designIndexPath } from '@conce/storefront/shared/designs/registry';
import links from '@conce/storefront/shared/locales/public-links.json';
import './navigation-menu.css';

const destinations = [
  ['home', '#home'],
  ['purchaseGuide', '#purchase-guide'],
  ['visitStore', '#store'],
  ['suppliers', '#suppliers'],
  ['help', '#questions'],
] as const;

export function NavigationMenu({ onClick }: { onClick: MouseEventHandler<HTMLElement> }) {
  const { t, i18n } = useTranslation('navigation');
  const { t: directions } = useTranslation('directions');
  const lang = i18n.language;

  return (
    <nav lang={lang} aria-label={t('menu')} className="navigation-sheet" onClick={onClick}>
      <Link href={links.routes.catalog} className="navigation-catalog">
        <span>
          {t('catalog')}
          <i aria-hidden="true">↗</i>
        </span>
        <Image
          unoptimized
          src="/design/campaign-640.webp"
          width="640"
          height="427"
          decoding="async"
          alt=""
        />
      </Link>
      <div className="navigation-index">
        <div className="navigation-anchors">
          {(['brands', 'community', 'story'] as const).map((key) => (
            <a key={key} href={'#' + key}>
              {t(key)}
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
        <div className="navigation-service">
          <Link href={designIndexPath}>{directions('gallery')}</Link>
          {destinations.map(([key, href]) => (
            <Link href={href} key={key}>
              {t(key)}
            </Link>
          ))}
        </div>
      </div>
      <footer className="navigation-contact">
        <button type="button" data-action="quick">
          {t('quick')}
          <i aria-hidden="true">↗</i>
        </button>
        <button type="button" data-action="whatsapp">
          WhatsApp<i aria-hidden="true">↗</i>
        </button>
      </footer>
    </nav>
  );
}
