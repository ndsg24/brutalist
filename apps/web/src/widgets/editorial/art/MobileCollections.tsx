import { Copy } from '@/features/preferences';
const imgFotografiaStreetwear = '/design/fotografia-streetwear-c286179fe32cc456-mobile.png';
const imgFotografiaPolerones = '/design/fotografia-polerones-8d2bba7a97444821-mobile.png';
const imgFotografiaCalzado = '/design/fotografia-calzado-b18ec02af87da745-mobile.png';
const imgWhatsapp = '/design/whatsapp-5d8a9b6925a0ea8f.svg';

export default function MobileCollections() {
  return (
    <div className="e732c69db5" data-figma="13:322" data-name="Selección editorial">
      <p className="e81f29151e" data-figma="13:323">
        <Copy
          original={'ELIGE TU LÍNEA'}
          es={'ELIGE TU LÍNEA'}
          en={'PICK A LINE'}
          pt={'ESCOLHA A LINHA'}
        />
      </p>
      <p className="e959967018" data-figma="13:324">
        <Copy
          original={'FOTOS DE REFERENCIA  /  STOCK VARIABLE'}
          es={'FOTOS DE REFERENCIA  /  STOCK VARIABLE'}
          en={'SAMPLE IMAGES  /  STOCK VARIES'}
          pt={'FOTOS ILUSTRATIVAS  /  ESTOQUE VARIÁVEL'}
        />
      </p>
      <a
        className="ee62ae6102"
        data-figma="13:325"
        data-name="Fotografía / Streetwear"
        aria-label="Fotografía / Streetwear"
        href="/catalogo?categoria=Vestuario"
      >
        <img alt="" className="ea179b8695" src={imgFotografiaStreetwear} />
      </a>
      <a
        className="e3860fd3c5"
        data-figma="13:326"
        data-name="Fotografía / Polerones"
        aria-label="Fotografía / Polerones"
        href="/catalogo?categoria=Vestuario"
      >
        <img alt="" className="ea179b8695" src={imgFotografiaPolerones} />
      </a>
      <a
        className="ec0504ab2a"
        data-figma="13:327"
        data-name="Fotografía / Calzado"
        aria-label="Fotografía / Calzado"
        href="/catalogo?categoria=Calzado"
      >
        <img alt="" className="ea179b8695" src={imgFotografiaCalzado} />
      </a>
      <a
        className="e80f76dfe4"
        data-figma="13:328"
        aria-label="JEANS"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e3c8c25a20">JEANS</p>
      </a>
      <a
        className="e050ae2618"
        data-figma="13:329"
        aria-label="POLERONES"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e446dfbac7">
          <Copy original={'POLERONES'} es={'POLERONES'} en={'HOODIES'} pt={'MOLETONS'} />
        </p>
      </a>
      <a
        className="ee2cd8a50b"
        data-figma="13:330"
        aria-label="CALZADO"
        href="/catalogo?categoria=Calzado"
      >
        <p className="e446dfbac7">
          <Copy original={'CALZADO'} es={'CALZADO'} en={'SHOES'} pt={'CALÇADOS'} />
        </p>
      </a>
      <button
        className="ea1de550cf"
        data-figma="13:331"
        aria-label="PIDE FOTOS Y TALLAS POR WHATSAPP ↗"
        type="button"
        data-action="PIDE FOTOS Y TALLAS POR WHATSAPP ↗"
      >
        <p className="e1d2597261">
          <Copy
            original={'PIDE FOTOS Y TALLAS POR WHATSAPP   ↗'}
            es={'PIDE FOTOS Y TALLAS POR WHATSAPP   ↗'}
            en={'PIDE FOTOS Y TALLAS POR WHATSAPP   ↗'}
            pt={'PEÇA FOTOS E TAMANHOS NO WHATSAPP ↗'}
          />
        </p>
      </button>
      <div className="e64d9b566c" data-figma="2056:58550" data-name="Glifo / whatsapp · 13:331">
        <div className="e763a8ef1b" data-figma="I2056:58550;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
