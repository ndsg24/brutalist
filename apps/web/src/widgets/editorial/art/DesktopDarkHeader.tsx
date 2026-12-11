import { Copy } from '@/features/preferences';
const imgIconoFast = '/design/icono-fast-16c9c5188a633140.svg';
const imgIconoGlobe = '/design/icono-globe-9e1ed5349205fa95.svg';
const imgApariencia = '/design/apariencia-8456d280907bcb55.svg';

export default function DesktopDarkHeader() {
  return (
    <div className="ef4ada4371" data-figma="61:21392" data-name="Cabecera · Maximalista">
      <div className="e906f46f8d" data-figma="113:32916" data-name="Barra / Maximalista">
        <div className="eeb8e61a8b" data-figma="113:32917" data-name="Marca / Maximalista">
          <p className="ecf5c2931e" data-figma="I113:32917;13:204">
            CONCE
          </p>
          <p className="e5a94b8a59" data-figma="I113:32917;13:205">
            .
          </p>
          <p className="e509691c7d" data-figma="I113:32917;13:206">
            OUTLET
          </p>
        </div>
        <a
          className="e30f629e66"
          data-figma="113:32921"
          data-name="Inicio"
          aria-label="Inicio"
          href="#inicio"
        >
          <div className="e11a912d6f" data-figma="2103:143765" data-name="Activa · Inicio" />
        </a>
        <button
          className="e43fed9298"
          data-figma="113:32922"
          data-name="Abrir menú"
          aria-label="Abrir menú"
          type="button"
          data-action="Abrir menú"
        >
          <div className="ef0a8f424f" data-figma="I113:32922;111:30945" data-name="Icono / fast">
            <img alt="" className="e0b91ac6d0" src={imgIconoFast} />
          </div>
        </button>
        <div className="e5ec9ce36f" data-figma="113:32925" data-name="Controles / Maximalista">
          <button
            className="e44c02ae0a"
            data-figma="I113:32925;111:30923"
            data-name="Idioma"
            aria-label="EN"
            type="button"
            data-action="Idioma"
          >
            <div className="e135a78acf" data-figma="I113:32925;111:30924" data-name="Banda" />
            <div className="e9a0a4857b" data-figma="I113:32925;111:30925" data-name="Icono / globe">
              <img alt="" className="e0b91ac6d0" src={imgIconoGlobe} />
            </div>
            <p className="e640401db7" data-figma="I113:32925;111:30929">
              <Copy original={'EN'} es={'ES'} en={'EN'} pt={'ES'} />
            </p>
          </button>
          <button
            className="e3a7f70df9"
            data-figma="I113:32925;111:30930"
            data-name="Apariencia"
            aria-label="Apariencia"
            type="button"
            data-action="Apariencia"
          >
            <img alt="" className="e0b91ac6d0" src={imgApariencia} />
          </button>
        </div>
        <a
          className="e17c03caf5"
          data-figma="113:32956"
          data-name="Acción / cat"
          aria-label="Catalog"
          href="/catalogo"
        >
          <p className="ed59a7ecbe" data-figma="113:32957">
            <Copy original={'Catalog'} es={'Catálogo'} en={'Catalog'} pt={'Catálogo'} />
          </p>
        </a>
        <a
          className="eb0f960c2b"
          data-figma="113:32958"
          data-name="Acción / brands"
          aria-label="Brands"
          href="#marcas"
        >
          <p className="ed59a7ecbe" data-figma="113:32959">
            <Copy original={'Brands'} es={'Marcas'} en={'Brands'} pt={'Marcas'} />
          </p>
        </a>
        <a
          className="eb306e6327"
          data-figma="113:32960"
          data-name="Acción / people"
          aria-label="Community"
          href="#comunidad"
        >
          <p className="ed59a7ecbe" data-figma="113:32961">
            <Copy original={'Community'} es={'Comunidad'} en={'Community'} pt={'Comunidad'} />
          </p>
        </a>
      </div>
    </div>
  );
}
