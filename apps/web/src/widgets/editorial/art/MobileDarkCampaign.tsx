import { Copy } from '@/features/preferences';
const imgFotografiaCampana = '/design/foto-de-referencia-2d7454b9f7729d31.png';
const imgWhatsapp = '/design/whatsapp-330f1c06b5540c8f.svg';

export default function MobileDarkCampaign() {
  return (
    <div className="ea6a9103dd" data-figma="39:5603" data-name="Campaña / Compra por volumen">
      <div className="e0b69e77c9" data-figma="39:5604" data-name="Fotografía / Campaña">
        <img alt="" className="ea179b8695" src={imgFotografiaCampana} />
      </div>
      <p className="ece2ee1fa0" data-figma="39:5605">
        <Copy
          original={'CONCEPCIÓN  /  ATACADO'}
          es={'CONCEPCIÓN   /   VENTA MAYORISTA'}
          en={'CONCEPCIÓN  /  WHOLESALE'}
          pt={'CONCEPCIÓN  /  ATACADO'}
        />
      </p>
      <p className="e35f66cad9" data-figma="39:5606">
        <Copy original={'VISTA SUA'} es={'VISTE TU'} en={'DRESS YOUR'} pt={'VISTA SUA'} />
      </p>
      <p className="efe9ed69f3" data-figma="39:5607">
        <Copy original={'LOJA.'} es={'TIENDA.'} en={'STORE.'} pt={'LOJA.'} />
      </p>
      <p className="e30771b9ad" data-figma="39:5608">
        <Copy
          original={'Roupas e calçados a partir de 6 por modelo.'}
          es={'Ropa y calzado desde 6 unidades por modelo.'}
          en={'Clothing and shoes from 6 units per style.'}
          pt={'Roupas e calçados a partir de 6 por modelo.'}
        />
      </p>
      <button
        className="e9b85d8da8"
        data-figma="39:5609"
        data-name="Acción / Negro"
        aria-label="Consultar no WhatsApp ↗"
        type="button"
        data-action="Acción / Negro"
      >
        <p className="e93de9a46a" data-figma="I39:5609;13:196">
          <Copy
            original={'Consultar no WhatsApp ↗'}
            es={'Consultar por WhatsApp    ↗'}
            en={'Ask on WhatsApp ↗'}
            pt={'Consultar no WhatsApp ↗'}
          />
        </p>
      </button>
      <div className="e6804d0842" data-figma="39:5610">
        <div className="e7b55ab419">
          <button
            className="ed416a730d"
            data-name="Sello de campaña"
            aria-label="ATACADO ↗"
            type="button"
            data-action="Sello de campaña"
          >
            <p className="ebdd84bb4a" data-figma="39:5611">
              <Copy original={'ATACADO'} es={'POR MAYOR'} en={'WHOLESALE'} pt={'ATACADO'} />
            </p>
            <p className="e2f08bff29" data-figma="39:5612">
              ↗
            </p>
          </button>
        </div>
      </div>
      <div
        className="e9f3cc3e73"
        data-figma="2056:58577"
        data-name="Glifo / whatsapp · I39:5609;13:196"
      >
        <div className="e74c3fb9df" data-figma="I2056:58577;2052:53608" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
