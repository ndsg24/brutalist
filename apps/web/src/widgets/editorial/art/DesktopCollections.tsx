import { Copy } from '@/features/preferences';
const imgFotografiaStreetwear = '/design/fotografia-streetwear-c286179fe32cc456.png';
const imgFotografiaPolerones = '/design/fotografia-polerones-8d2bba7a97444821.png';
const imgFotografiaCalzado = '/design/fotografia-calzado-b18ec02af87da745.png';
const imgWhatsapp = '/design/whatsapp-964c53ff3c2b81b1.svg';

export default function DesktopCollections() {
  return (
    <div className="e732c69db5" data-figma="13:240" data-name="Selección editorial">
      <p className="e3f113bf28" data-figma="13:241">
        <Copy
          original={'ELIGE TU LÍNEA'}
          es={'ELIGE TU LÍNEA'}
          en={'PICK A LINE'}
          pt={'ESCOLHA A LINHA'}
        />
      </p>
      <p className="eb4c5a2e00" data-figma="13:242">
        <Copy
          original={'FOTOS DE REFERENCIA  /  STOCK VARIABLE'}
          es={'FOTOS DE REFERENCIA  /  STOCK VARIABLE'}
          en={'SAMPLE IMAGES  /  STOCK VARIES'}
          pt={'FOTOS ILUSTRATIVAS  /  ESTOQUE VARIÁVEL'}
        />
      </p>
      <a
        className="e10197327e"
        data-figma="13:243"
        data-name="Fotografía / Streetwear"
        aria-label="Fotografía / Streetwear"
        href="/catalogo?categoria=Vestuario"
      >
        <picture>
          <source
            media="(min-width:1441px)"
            srcSet="/design/reel-dxwy-pc-ixn3g-d8d67fa6da9cacda.png"
          />
          <img alt="" className="ea179b8695" src={imgFotografiaStreetwear} />
        </picture>
      </a>
      <a
        className="e7062b99db"
        data-figma="13:244"
        data-name="Fotografía / Polerones"
        aria-label="Fotografía / Polerones"
        href="/catalogo?categoria=Vestuario"
      >
        <picture>
          <source
            media="(min-width:1441px)"
            srcSet="/design/foto-de-referencia3-a0985bfeba286626.png"
          />
          <img alt="" className="ea179b8695" src={imgFotografiaPolerones} />
        </picture>
      </a>
      <a
        className="eb0c8e30f2"
        data-figma="13:245"
        data-name="Fotografía / Calzado"
        aria-label="Fotografía / Calzado"
        href="/catalogo?categoria=Calzado"
      >
        <picture>
          <source media="(min-width:1441px)" srcSet="/design/reel-dy-gpbcdt-b60a8adbd9bf77aa.png" />
          <img alt="" className="ea179b8695" src={imgFotografiaCalzado} />
        </picture>
      </a>
      <a
        className="eee91199d8"
        data-figma="13:246"
        aria-label="JEANS"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e60e09baf6">JEANS</p>
      </a>
      <a
        className="e2d59bed70"
        data-figma="13:247"
        aria-label="POLERONES"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e0d87556e2">
          <Copy original={'POLERONES'} es={'POLERONES'} en={'HOODIES'} pt={'MOLETONS'} />
        </p>
      </a>
      <a
        className="eb84ffbdee"
        data-figma="13:248"
        aria-label="CALZADO"
        href="/catalogo?categoria=Calzado"
      >
        <p className="e0d87556e2">
          <Copy original={'CALZADO'} es={'CALZADO'} en={'SHOES'} pt={'CALÇADOS'} />
        </p>
      </a>
      <button
        className="e4eb80e9a7"
        data-figma="13:249"
        aria-label="PIDE FOTOS Y TALLAS POR WHATSAPP ↗"
        type="button"
        data-action="PIDE FOTOS Y TALLAS POR WHATSAPP ↗"
      >
        <p className="e47bb5c7e9">
          <Copy
            original={'PIDE FOTOS Y TALLAS POR WHATSAPP    ↗'}
            es={'PIDE FOTOS Y TALLAS POR WHATSAPP    ↗'}
            en={'ASK FOR PHOTOS AND SIZES ON WHATSAPP ↗'}
            pt={'PIDE FOTOS Y TALLAS POR WHATSAPP    ↗'}
          />
        </p>
      </button>
      <div className="e4eb297118" data-figma="2056:58544" data-name="Glifo / whatsapp · 13:249">
        <div className="e053bd38fd" data-figma="I2056:58544;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
