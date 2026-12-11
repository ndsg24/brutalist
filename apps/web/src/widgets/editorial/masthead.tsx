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
      <span className="appearance-disc" aria-hidden="true" />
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
