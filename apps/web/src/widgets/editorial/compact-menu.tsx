import { usePreferences } from '@/features/preferences';
const destinations = [
  ['Catálogo', '/catalogo'],
  ['Marcas', '#marcas'],
  ['Comunidad', '#comunidad'],
  ['Historia', '#historia'],
  ['Cómo comprar', '#como-comprar'],
  ['Ayuda', '#preguntas'],
  ['Proveedores', '#proveedores'],
  ['Visitar tienda', '#tienda'],
  ['Mi carrito', '/carrito'],
  ['Inicio', '#inicio'],
] as const;
export function CompactMenu() {
  const { language, dark } = usePreferences();
  return (
    <div className="compact-menu">
      <header>
        <a href="#inicio" className="compact-wordmark">
          CONCE<span>.</span>OUTLET
        </a>
        <div>
          <button data-action="Idioma" type="button" aria-label="Idioma">
            {(language ?? 'es').toUpperCase()}
          </button>
          <button
            data-action="Apariencia"
            type="button"
            aria-label="Apariencia"
            aria-pressed={dark}
          >
            ◐
          </button>
          <button data-action="Cerrar menú" type="button" aria-label="Cerrar menú">
            ×
          </button>
        </div>
      </header>
      <div className="compact-menu-links">
        {destinations.map(([text, href]) => (
          <a key={href} href={href}>
            {text}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
        <button data-action="Abrir / quick" type="button">
          Consulta rápida <span>↗</span>
        </button>
        <button data-action="Abrir / whats" type="button">
          WhatsApp <span>↗</span>
        </button>
      </div>
    </div>
  );
}
