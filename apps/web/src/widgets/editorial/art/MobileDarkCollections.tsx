import { Copy } from '@/features/preferences';
const imgFotografiaStreetwear = '/design/fotografia-streetwear-c286179fe32cc456-mobile.png';
const imgFotografiaPolerones = '/design/fotografia-polerones-8d2bba7a97444821-mobile.png';
const imgFotografiaCalzado = '/design/fotografia-calzado-b18ec02af87da745-mobile.png';
const imgWhatsapp = '/design/whatsapp-5d8a9b6925a0ea8f.svg';

export default function MobileDarkCollections() {
  return (
    <div className="e17db8132b" data-figma="39:5644" data-name="Selección editorial">
      <p className="e61c392fba" data-figma="39:5645">
        <Copy
          original={'ESCOLHA A LINHA'}
          es={'ELIGE TU LÍNEA'}
          en={'PICK A LINE'}
          pt={'ESCOLHA A LINHA'}
        />
      </p>
      <p className="efb673602d" data-figma="39:5646">
        <Copy
          original={'FOTOS ILUSTRATIVAS  /  ESTOQUE VARIÁVEL'}
          es={'FOTOS DE REFERENCIA  /  STOCK VARIABLE'}
          en={'SAMPLE IMAGES  /  STOCK VARIES'}
          pt={'FOTOS ILUSTRATIVAS  /  ESTOQUE VARIÁVEL'}
        />
      </p>
      <a
        className="ee62ae6102"
        data-figma="39:5647"
        data-name="Fotografía / Streetwear"
        aria-label="Fotografía / Streetwear"
        href="/catalogo?categoria=Vestuario"
      >
        <img alt="" className="ea179b8695" src={imgFotografiaStreetwear} />
      </a>
      <a
        className="e3860fd3c5"
        data-figma="39:5648"
        data-name="Fotografía / Polerones"
        aria-label="Fotografía / Polerones"
        href="/catalogo?categoria=Vestuario"
      >
        <img alt="" className="ea179b8695" src={imgFotografiaPolerones} />
      </a>
      <a
        className="ec0504ab2a"
        data-figma="39:5649"
        data-name="Fotografía / Calzado"
        aria-label="Fotografía / Calzado"
        href="/catalogo?categoria=Calzado"
      >
        <img alt="" className="ea179b8695" src={imgFotografiaCalzado} />
      </a>
      <a
        className="e8d90e4982"
        data-figma="39:5650"
        aria-label="JEANS"
        href="/catalogo?categoria=Vestuario"
      >
        <p className="e3c8c25a20">JEANS</p>
      </a>
      <button
        className="e0898566c7"
        data-figma="39:5651"
        aria-label="MOLETONS"
        type="button"
        data-action="MOLETONS"
      >
        <p className="e446dfbac7">
          <Copy original={'MOLETONS'} es={'POLERONES'} en={'HOODIES'} pt={'MOLETONS'} />
        </p>
      </button>
      <a
        className="e0101a9b87"
        data-figma="39:5652"
        aria-label="CALÇADOS"
        href="/catalogo?categoria=Calzado"
      >
        <p className="e446dfbac7">
          <Copy original={'CALÇADOS'} es={'CALZADO'} en={'SHOES'} pt={'CALÇADOS'} />
        </p>
      </a>
      <button
        className="e1f379ef57"
        data-figma="39:5653"
        aria-label="PEÇA FOTOS E TAMANHOS NO WHATSAPP ↗"
        type="button"
        data-action="PEÇA FOTOS E TAMANHOS NO WHATSAPP ↗"
      >
        <p className="e627fa5da0">
          <Copy
            original={'PEÇA FOTOS E TAMANHOS NO WHATSAPP ↗'}
            es={'PIDE FOTOS Y TALLAS POR WHATSAPP   ↗'}
            en={'PIDE FOTOS Y TALLAS POR WHATSAPP   ↗'}
            pt={'PEÇA FOTOS E TAMANHOS NO WHATSAPP ↗'}
          />
        </p>
      </button>
      <div className="e64d9b566c" data-figma="2056:58580" data-name="Glifo / whatsapp · 39:5653">
        <div className="e763a8ef1b" data-figma="I2056:58580;2052:53611" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
