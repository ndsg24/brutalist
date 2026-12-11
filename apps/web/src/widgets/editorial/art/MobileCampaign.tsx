import { Copy } from '@/features/preferences';
const imgFotografiaCampana = '/design/foto-de-referencia-2d7454b9f7729d31.png';
const imgWhatsapp = '/design/whatsapp-330f1c06b5540c8f.svg';

export default function MobileCampaign() {
  return (
    <div className="ea6a9103dd" data-figma="13:309" data-name="Campaña / Compra por volumen">
      <div className="e0b69e77c9" data-figma="13:310" data-name="Fotografía / Campaña">
        <img alt="" className="ea179b8695" src={imgFotografiaCampana} />
      </div>
      <p className="ece2ee1fa0" data-figma="13:311">
        <Copy
          original={'CONCEPCIÓN   /   VENTA MAYORISTA'}
          es={'CONCEPCIÓN   /   VENTA MAYORISTA'}
          en={'CONCEPCIÓN  /  WHOLESALE'}
          pt={'CONCEPCIÓN  /  ATACADO'}
        />
      </p>
      <p className="e35f66cad9" data-figma="13:312">
        <Copy original={'VISTE TU'} es={'VISTE TU'} en={'DRESS YOUR'} pt={'VISTA SUA'} />
      </p>
      <p className="efe9ed69f3" data-figma="13:313">
        <Copy original={'TIENDA.'} es={'TIENDA.'} en={'STORE.'} pt={'LOJA.'} />
      </p>
      <p className="e30771b9ad" data-figma="13:314">
        <Copy
          original={'Ropa y calzado desde 6 unidades por modelo.'}
          es={'Ropa y calzado desde 6 unidades por modelo.'}
          en={'Clothing and shoes from 6 units per style.'}
          pt={'Roupas e calçados a partir de 6 por modelo.'}
        />
      </p>
      <button
        className="e9b85d8da8"
        data-figma="13:315"
        data-name="Acción / Negro"
        aria-label="Consultar por WhatsApp ↗"
        type="button"
        data-action="Acción / Negro"
      >
        <p className="efc30cef86" data-figma="I13:315;13:196">
          <Copy
            original={'Consultar por WhatsApp    ↗'}
            es={'Consultar por WhatsApp    ↗'}
            en={'Ask on WhatsApp ↗'}
            pt={'Consultar no WhatsApp ↗'}
          />
        </p>
      </button>
      <div className="e6804d0842" data-figma="13:317">
        <div className="e7b55ab419">
          <button
            className="e9496e5b4e"
            data-name="Sello de campaña"
            aria-label="POR MAYOR ↗"
            type="button"
            data-action="Sello de campaña"
          >
            <p className="e3cd786adb" data-figma="13:318">
              <Copy original={'POR MAYOR'} es={'POR MAYOR'} en={'WHOLESALE'} pt={'ATACADO'} />
            </p>
            <p className="e0420bf576" data-figma="13:319">
              ↗
            </p>
          </button>
        </div>
      </div>
      <div
        className="e9f3cc3e73"
        data-figma="2056:58547"
        data-name="Glifo / whatsapp · I13:315;13:196"
      >
        <div className="e74c3fb9df" data-figma="I2056:58547;2052:53608" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
