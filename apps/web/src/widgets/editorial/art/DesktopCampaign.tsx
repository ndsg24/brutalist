import { Copy } from '@/features/preferences';
const imgFotografiaCampana = '/design/foto-de-referencia-2d7454b9f7729d31.png';
const imgWhatsapp = '/design/whatsapp-330f1c06b5540c8f.svg';

export default function DesktopCampaign() {
  return (
    <div className="ea6a9103dd" data-figma="13:227" data-name="Campaña / Compra por volumen">
      <div className="e4e3a47b6f" data-figma="13:228" data-name="Fotografía / Campaña">
        <img alt="" className="ea179b8695" src={imgFotografiaCampana} />
      </div>
      <p className="ec378ba775" data-figma="13:229">
        <Copy
          original={'CONCEPCIÓN   /   VENTA MAYORISTA'}
          es={'CONCEPCIÓN   /   VENTA MAYORISTA'}
          en={'CONCEPCIÓN  /  WHOLESALE'}
          pt={'CONCEPCIÓN  /  ATACADO'}
        />
      </p>
      <p className="e70fd9af8d" data-figma="13:230">
        <Copy original={'VISTE TU'} es={'VISTE TU'} en={'DRESS YOUR'} pt={'VISTA SUA'} />
      </p>
      <p className="e8c0578177" data-figma="13:231">
        <Copy original={'TIENDA.'} es={'TIENDA.'} en={'STORE.'} pt={'LOJA.'} />
      </p>
      <div className="ee7ac6d5f8" data-figma="13:232">
        <p className="e12bc295f4">
          <Copy
            original={'Ropa y calzado desde 6 unidades por modelo.'}
            es={'Ropa y calzado desde 6 unidades por modelo.'}
            en={'Clothing and shoes from 6 units per style.'}
            pt={'Roupas e calçados a partir de 6 por modelo.'}
          />
        </p>
        <p className="e446dfbac7">
          <Copy
            original={'Envíos desde Concepción a todo Chile.'}
            es={'Envíos desde Concepción a todo Chile.'}
            en={'We ship from Concepción across Chile.'}
            pt={'Envíos desde Concepción a todo Chile.'}
          />
        </p>
      </div>
      <button
        className="eaf6173ca1"
        data-figma="13:233"
        data-name="Acción / Negro"
        aria-label="Consultar por WhatsApp ↗"
        type="button"
        data-action="Acción / Negro"
      >
        <p className="efc30cef86" data-figma="I13:233;13:196">
          <Copy
            original={'Consultar por WhatsApp    ↗'}
            es={'Consultar por WhatsApp    ↗'}
            en={'Ask on WhatsApp ↗'}
            pt={'Consultar no WhatsApp ↗'}
          />
        </p>
      </button>
      <div className="e23d63a106" data-figma="13:235">
        <div className="e7b55ab419">
          <button
            className="edfbf3f22c"
            data-name="Sello de campaña"
            aria-label="POR MAYOR ↗"
            type="button"
            data-action="Sello de campaña"
          >
            <p className="e6cb609dab" data-figma="13:236">
              <Copy original={'POR MAYOR'} es={'POR MAYOR'} en={'WHOLESALE'} pt={'ATACADO'} />
            </p>
            <p className="e56bfaefdb" data-figma="13:237">
              ↗
            </p>
          </button>
        </div>
      </div>
      <div
        className="ef066ad194"
        data-figma="2056:58541"
        data-name="Glifo / whatsapp · I13:233;13:196"
      >
        <div className="e74c3fb9df" data-figma="I2056:58541;2052:53608" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </div>
    </div>
  );
}
