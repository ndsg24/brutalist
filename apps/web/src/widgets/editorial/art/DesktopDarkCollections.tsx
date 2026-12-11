import { Copy } from '@/features/preferences';
const imgFotografiaStreetwear = '/design/fotografia-streetwear-c286179fe32cc456.png';
const imgFotografiaPolerones = '/design/fotografia-polerones-8d2bba7a97444821.png';
const imgFotografiaCalzado = '/design/fotografia-calzado-b18ec02af87da745.png';
const imgWhatsapp = '/design/whatsapp-964c53ff3c2b81b1.svg';

export default function DesktopDarkCollections() {
  return (
    <div className="e17db8132b" data-figma="39:5521" data-name="Selección editorial">
      <p className="e5191275bb" data-figma="39:5522">
        <Copy
          original={'PICK A LINE'}
          es={'ELIGE TU LÍNEA'}
          en={'PICK A LINE'}
          pt={'ESCOLHA A LINHA'}
        />
      </p>
      <p className="ee56654049" data-figma="39:5523">
        <Copy
          original={'SAMPLE IMAGES  /  STOCK VARIES'}
          es={'FOTOS DE REFERENCIA  /  STOCK VARIABLE'}
          en={'SAMPLE IMAGES  /  STOCK VARIES'}
          pt={'FOTOS ILUSTRATIVAS  /  ESTOQUE VARIÁVEL'}
        />
      </p>
      <a
        className="e10197327e"
        data-figma="39:5524"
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
        data-figma="39:5525"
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
        data-figma="39:5526"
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
        className="e3bed3b53c"
        data-figma="39:5527"
        aria-label="JEANS"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e60e09baf6">JEANS</p>
      </a>
      <a
        className="e47066d332"
        data-figma="39:5528"
        aria-label="HOODIES"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e0d87556e2">
          <Copy original={'HOODIES'} es={'POLERONES'} en={'HOODIES'} pt={'MOLETONS'} />
        </p>
      </a>
      <a
        className="ee6413a9d2"
        data-figma="39:5529"
        aria-label="SHOES"
        href="/catalogo?categoria=Calzado"
      >
        <p className="e0d87556e2">
          <Copy original={'SHOES'} es={'CALZADO'} en={'SHOES'} pt={'CALÇADOS'} />
        </p>
      </a>
      <button
        className="e50b268de2"
        data-figma="39:5530"
        aria-label="ASK FOR PHOTOS AND SIZES ON WHATSAPP ↗"
        type="button"
        data-action="ASK FOR PHOTOS AND SIZES ON WHATSAPP ↗"
      >
        <p className="ee0a7c1461">
          <Copy
            original={'ASK FOR PHOTOS AND SIZES ON WHATSAPP ↗'}
            es={'PIDE FOTOS Y TALLAS POR WHATSAPP    ↗'}
            en={'ASK FOR PHOTOS AND SIZES ON WHATSAPP ↗'}
            pt={'PIDE FOTOS Y TALLAS POR WHATSAPP    ↗'}
          />
        </p>
      </button>
      <div className="e4eb297118" data-figma="2056:58574" data-name="Glifo / whatsapp · 39:5530">
        <div className="e053bd38fd" data-figma="I2056:58574;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
