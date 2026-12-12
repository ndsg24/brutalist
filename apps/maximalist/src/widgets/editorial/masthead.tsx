import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useRef, useState } from 'react';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { Dialog } from '@conce/storefront/shared/ui/dialog';
import { NavigationMenu } from './navigation-menu';
import { HeaderControls, type HeaderPanel } from './header-controls';
import { LanguageSelect } from './language-select';
import './masthead.css';

const navigation = [
  { href: publicLinks.routes.catalog, label: 'catalog' },
  { href: '#brands', label: 'brands' },
  { href: '#community', label: 'community' },
] as const;

export function Masthead() {
  const [panel, setPanel] = useState<HeaderPanel | null>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const tools = useRef<HTMLDivElement>(null);
  const { t } = useTranslation('navigation');
  const choosing = panel === 'language' || panel === 'menu-language';

  function back() {
    if (panel === 'menu-language') {
      setPanel('menu');
      tools.current
        ?.querySelector<HTMLButtonElement>('.language-trigger')
        ?.focus({ preventScroll: true });
    } else {
      setPanel(null);
    }
  }

  return (
    <>
      <header className="masthead">
        <a className="masthead-brand" href="#home" aria-label={`Conce Outlet, ${t('home')}`}>
          CONCE<span>.</span>OUTLET
        </a>
        <nav className="masthead-links" aria-label={t('primaryNavigation')}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {t(item.label)}
            </Link>
          ))}
        </nav>
        <HeaderControls
          controls={anchor}
          panel={null}
          onLanguage={() => setPanel('language')}
          onMenu={() => setPanel('menu')}
        />
      </header>
      {panel && (
        <Dialog label={choosing ? t('language') : t('dialog')} onClose={back} anchor={anchor}>
          <HeaderControls
            controls={tools}
            panel={panel}
            onLanguage={() => (choosing ? back() : setPanel('menu-language'))}
            onMenu={back}
          />
          <div
            className="header-panel-body"
            data-panel={choosing ? 'language' : 'menu'}
            data-menu-open={panel === 'language' ? undefined : ''}
          >
            {choosing ? (
              <LanguageSelect onSelect={back} />
            ) : (
              <NavigationMenu
                onClick={(event) => {
                  if ((event.target as Element).closest('a,button')) {
                    setPanel(null);
                  }
                }}
              />
            )}
          </div>
        </Dialog>
      )}
    </>
  );
}
