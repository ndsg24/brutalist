import Image from 'next/image';
import Link from 'next/link';
import type { RefObject } from 'react';
import { useTranslation } from 'react-i18next';

import links from '@conce/storefront/shared/locales/public-links.json';

export type HeaderPanel = 'menu' | 'language' | 'menu-language';

interface Props {
  panel: HeaderPanel | null;
  controls: RefObject<HTMLDivElement | null>;
  onLanguage: () => void;
  onMenu: () => void;
}

export function HeaderControls({ panel, controls, onLanguage, onMenu }: Props) {
  const { t, i18n } = useTranslation('navigation');
  const current = i18n.language;
  const choosing = panel === 'language' || panel === 'menu-language';

  return (
    <div className="masthead-actions" ref={controls}>
      <button
        className="language-trigger"
        type="button"
        aria-label={t('language') + ', ' + t('nativeName')}
        aria-expanded={choosing}
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          onLanguage();
        }}
      >
        <Image src="/design/icon-globe-9e1ed5349205fa95.svg" width={18} height={18} alt="" />
        <span>{current.toUpperCase()}</span>
      </button>
      <Link
        className="masthead-cart"
        href={links.routes.cart}
        aria-label={t('cart')}
        title={t('cart')}
      >
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M2 4h3l2.5 11h11l2-8H6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <g fill="currentColor">
            <circle cx="9" cy="19" r="1.7" />
            <circle cx="17" cy="19" r="1.7" />
          </g>
        </svg>
      </Link>
      <button
        className={'header-toggle ' + (panel ? 'header-close' : 'masthead-menu')}
        data-action={panel ? 'close-menu' : undefined}
        type="button"
        aria-label={panel ? (choosing ? t('closeLanguage') : t('close')) : t('open')}
        aria-haspopup={panel ? undefined : 'dialog'}
        aria-expanded={!!panel}
        onClick={(event) => {
          event.stopPropagation();
          event.currentTarget.focus({ preventScroll: true });
          onMenu();
        }}
      >
        {panel ? (
          <span className="close-mark" aria-hidden="true" />
        ) : (
          <Image width={26} height={26} src="/design/icon-fast-16c9c5188a633140.svg" alt="" />
        )}
      </button>
    </div>
  );
}
