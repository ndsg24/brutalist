import Image from 'next/image';
import { usePreferences } from '@/features/preferences';
import './masthead.css';

const navigation = [
  { href: '/catalogo', es: 'Catálogo', en: 'Catalog', pt: 'Catálogo' },
  { href: '#marcas', es: 'Marcas', en: 'Brands', pt: 'Marcas' },
  { href: '#comunidad', es: 'Comunidad', en: 'Community', pt: 'Comunidade' },
] as const;

export function AppearanceButton({ className = '' }: { className?: string }) {
  const { dark } = usePreferences();
  return (
    <button
      className={'appearance-button ' + className}
      type="button"
      data-action="Apariencia"
      aria-label="Apariencia"
      aria-pressed={dark}
    >
      <span className="appearance-disc" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {dark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </>
          ) : (
            <path d="M21 12.8A9 9 0 0 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8Z" />
          )}
        </svg>
      </span>
    </button>
  );
}

export function Masthead() {
  const { language } = usePreferences();
  const lang = language ?? 'es';
  return (
    <header className="masthead">
      <a className="masthead-brand" href="#inicio" aria-label="Conce Outlet, inicio">
        CONCE<span>.</span>OUTLET
      </a>
      <nav className="masthead-links" aria-label="Navegación principal">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item[lang]}
          </a>
        ))}
      </nav>
      <div className="masthead-actions">
        <button
          type="button"
          className="masthead-language"
          data-action="Idioma"
          aria-label="Idioma"
        >
          <Image width={20} height={20} src="/design/icono-globe-9e1ed5349205fa95.svg" alt="" />
          {lang.toUpperCase()}
        </button>
        <AppearanceButton />
        <button
          className="masthead-menu"
          type="button"
          data-action="Abrir menú"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
        >
          <Image width={29} height={29} src="/design/icono-fast-16c9c5188a633140.svg" alt="" />
        </button>
      </div>
    </header>
  );
}
