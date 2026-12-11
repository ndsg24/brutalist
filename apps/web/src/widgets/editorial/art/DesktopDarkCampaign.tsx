import { Copy } from '@/features/preferences';
const imgFotografiaCampana = '/design/foto-de-referencia-2d7454b9f7729d31.png';
const imgWhatsapp = '/design/whatsapp-330f1c06b5540c8f.svg';

export default function DesktopDarkCampaign() {
  return (
    <div className="ea6a9103dd" data-figma="39:5484" data-name="Campaña / Compra por volumen">
      <div className="e4e3a47b6f" data-figma="39:5485" data-name="Fotografía / Campaña">
        <img alt="" className="ea179b8695" src={imgFotografiaCampana} />
      </div>
      <p className="ec378ba775" data-figma="39:5486">
        <Copy
          original={'CONCEPCIÓN  /  WHOLESALE'}
          es={'CONCEPCIÓN   /   VENTA MAYORISTA'}
          en={'CONCEPCIÓN  /  WHOLESALE'}
          pt={'CONCEPCIÓN  /  ATACADO'}
        />
      </p>
      <p className="e70fd9af8d" data-figma="39:5487">
        <Copy original={'DRESS YOUR'} es={'VISTE TU'} en={'DRESS YOUR'} pt={'VISTA SUA'} />
      </p>
      <p className="e8c0578177" data-figma="39:5488">
        <Copy original={'STORE.'} es={'TIENDA.'} en={'STORE.'} pt={'LOJA.'} />
      </p>
      <div className="ee7ac6d5f8" data-figma="39:5489">
        <p className="e12bc295f4">
          <Copy
            original={'Clothing and shoes from 6 units per style.'}
            es={'Ropa y calzado desde 6 unidades por modelo.'}
            en={'Clothing and shoes from 6 units per style.'}
            pt={'Roupas e calçados a partir de 6 por modelo.'}
          />
        </p>
        <p className="e446dfbac7">
          <Copy
            original={'We ship from Concepción across Chile.'}
            es={'Envíos desde Concepción a todo Chile.'}
            en={'We ship from Concepción across Chile.'}
            pt={'Envíos desde Concepción a todo Chile.'}
          />
        </p>
      </div>
      <button
        className="eaf6173ca1"
        data-figma="39:5490"
        data-name="Acción / Negro"
        aria-label="Ask on WhatsApp ↗"
        type="button"
        data-action="Acción / Negro"
      >
        <p className="e93de9a46a" data-figma="I39:5490;13:196">
          <Copy
            original={'Ask on WhatsApp ↗'}
            es={'Consultar por WhatsApp    ↗'}
            en={'Ask on WhatsApp ↗'}
            pt={'Consultar no WhatsApp ↗'}
          />
        </p>
      </button>
      <div className="e23d63a106" data-figma="39:5491">
        <div className="e7b55ab419">
          <button
            className="e5ff3a2d87"
            data-name="Sello de campaña"
            aria-label="WHOLESALE ↗"
            type="button"
            data-action="Sello de campaña"
          >
            <p className="ea70d4dc14" data-figma="39:5492">
              <Copy original={'WHOLESALE'} es={'POR MAYOR'} en={'WHOLESALE'} pt={'ATACADO'} />
            </p>
            <p className="e9b21fc584" data-figma="39:5493">
              ↗
            </p>
          </button>
        </div>
      </div>
      <div
        className="ef066ad194"
        data-figma="2056:58571"
        data-name="Glifo / whatsapp · I39:5490;13:196"
      >
        <div className="e74c3fb9df" data-figma="I2056:58571;2052:53608" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
