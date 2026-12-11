import { Copy } from '@/features/preferences';
export default function DesktopCatalogRibbon() {
  return (
    <div className="e37164d85a" data-figma="13:238" data-name="Franja de campaña">
      <a
        className="e60810c121"
        data-figma="2015:36235"
        data-name="V2 / Cinta de catálogo"
        aria-label="VER CATÁLOGO DENIM / STREETWEAR / SPORT / OUTLET / CONCE"
        href="/catalogo"
      >
        <div
          className="e09d7f717f"
          data-figma="2015:36236"
          data-name="Tienda / V2 / Colección / ABRIR CATÁLOGO"
        >
          <p className="ecd9890cce" data-figma="2015:36237">
            <Copy
              original={'VER CATÁLOGO'}
              es={'VER CATÁLOGO'}
              en={'VIEW CATALOG'}
              pt={'VER CATÁLOGO'}
            />
          </p>
        </div>
        <p
          className="e084c47f6c"
          data-figma="2015:36238"
        >{`DENIM     /     STREETWEAR     /     SPORT     /     OUTLET     /     CONCE`}</p>
      </a>
    </div>
  );
}
