'use client';
import { useState, type CSSProperties, type MouseEvent } from 'react';
import { BrandGroup } from './brand-tag';
import { Masthead } from './masthead';
import { Campaign } from './campaign';
import { sections } from './sections';
import { CompactMenu } from './compact-menu';
import DesktopMenu from './art/DesktopMenu';
import MobileMenu from './art/MobileMenu';
import { usePreferences } from '@/features/preferences';
import { Inquiry } from '@/features/inquiry';
import { Dialog } from '@/shared/ui/dialog';
import './editorial.css';
import './layout.css';
import './panoramic.css';
import './desktop-sections.css';
export function Editorial() {
  const { dark, toggle, choose, language } = usePreferences();
  const [menu, setMenu] = useState(false),
    [modal, setModal] = useState(''),
    [brands, setBrands] = useState(0);
  const handle = (ev: MouseEvent<HTMLElement>) => {
    const el = (ev.target as HTMLElement).closest<HTMLElement>('a,button');
    if (!el) return;
    const action = el.dataset.action || '';
    if (el.tagName === 'A') {
      if (menu) setMenu(false);
      return;
    }
    if (action === 'Abrir menú') {
      setMenu(true);
      return;
    }
    if (action === 'Cerrar menú') {
      setMenu(false);
      return;
    }
    if (action === 'Apariencia') {
      toggle();
      setMenu(false);
      return;
    }
    if (action === 'Idioma') {
      setMenu(false);
      setModal('Idioma');
      return;
    }
    if (action.startsWith('Ver etiquetas')) {
      setBrands(Math.floor((Number(action.match(/\d+/)?.[0]) - 1) / 4));
      return;
    }
    if (/Lincoyán|Cómo llegar|Directions|chegar/.test(action)) {
      window.open(
        'https://www.google.com/maps/search/?api=1&query=Lincoy%C3%A1n+877+Concepci%C3%B3n',
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }
    if (action) {
      setMenu(false);
      setModal(action.includes('Sello') || action.includes('Paso') ? 'Pedido mayorista' : action);
    }
  };
  return (
    <>
      <BrandGroup.Provider value={brands}>
        <main className="editorial" onClick={handle} aria-label="Conce Outlet">
          <h1 className="sr-only">Conce Outlet · Ropa y calzado en Concepción</h1>
          <section id="inicio" className="editorial-section" aria-label="Cabecera">
            <div className="editorial-frame">
              <Masthead />
            </div>
          </section>
          <section id="campana" className="editorial-section" aria-label="Compra por volumen">
            <div className="campaign-margin margin-left" aria-hidden="true">
              <span>CO　/　01</span>
              <i />
              <span>CONCEPCIÓN　—　CHILE</span>
            </div>
            <div className="campaign-margin margin-right" aria-hidden="true">
              <span>CONCE.OUTLET</span>
              <i />
              <span>01　/　01</span>
            </div>
            <div className="editorial-frame">
              <div className="art">
                <Campaign />
              </div>
            </div>
          </section>
          {sections.map((s) => {
            const darkArt = dark && language !== 'es';
            const D = s.variants[darkArt ? 2 : 0],
              M = s.variants[darkArt ? 3 : 1];
            return (
              <section
                key={s.id}
                id={s.id}
                aria-label={s.label}
                data-brand-group={s.id === 'marcas' ? brands : undefined}
                className="editorial-section"
                style={{ '--dh': s.desktopHeight, '--mh': s.mobileHeight } as CSSProperties}
              >
                <h2 className="sr-only">{s.label}</h2>
                <div className="editorial-frame">
                  <div className="art desktop-art">
                    <D />
                  </div>
                  <div className="art mobile-art">
                    <M />
                  </div>
                </div>
              </section>
            );
          })}
        </main>
      </BrandGroup.Provider>
      {menu && (
        <Dialog label="Menú de navegación" onClose={() => setMenu(false)} full>
          <nav className="editorial menu-board" onClick={handle}>
            <CompactMenu />
            <div className="art desktop-art">
              <DesktopMenu />
            </div>
            <div className="art mobile-art">
              <MobileMenu />
            </div>
          </nav>
        </Dialog>
      )}
      {modal === 'Idioma' ? (
        <Dialog label="Idioma" onClose={() => setModal('')}>
          <div className="dialog-bar">
            Idioma{' '}
            <button aria-label="Cerrar" onClick={() => setModal('')}>
              ×
            </button>
          </div>
          <div className="dialog-body">
            {(['es', 'en', 'pt'] as const).map((l, i) => (
              <button
                className="secondary"
                key={l}
                onClick={() => {
                  choose(l);
                  setModal('');
                }}
              >
                {['Español', 'English', 'Português'][i]}
              </button>
            ))}
          </div>
        </Dialog>
      ) : (
        modal && <Inquiry key={modal} intent={modal} onClose={() => setModal('')} />
      )}
    </>
  );
}
