import { Copy } from '@/features/preferences';
const imgWhatsapp = '/design/whatsapp-929cece2c717cb83.svg';

function MaximalistaAyudaEscritorio({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e00e168ea9'}
      data-figma="2020:42976"
      data-name="Maximalista   ·   Ayuda   /   Escritorio"
    >
      <p className="ead25636b6" data-figma="2020:42978">
        <Copy
          original={'Antes de comprar'}
          es={'Antes de comprar'}
          en={'Before you buy'}
          pt={'Antes de comprar'}
        />
      </p>
      <button
        className="eda73518b7"
        data-figma="2020:42980"
        data-name="Tienda / V2 / Colección / Ayuda"
        aria-label="Ayuda ↗"
        type="button"
        data-action="Tienda / V2 / Colección / Ayuda"
      >
        <p className="e004bdaa4d" data-figma="2020:42981">
          <Copy original={'Ayuda  ↗'} es={'Ayuda  ↗'} en={'Help  ↗'} pt={'Ajuda  ↗'} />
        </p>
      </button>
      <button
        className="ebd094fa10"
        data-figma="2020:42989"
        data-name="Consulta / 0"
        aria-label="¿Cuál es el mínimo? ↗ Compra mayorista desde 6 unidades por modelo."
        type="button"
        data-action="Consulta / 0"
      >
        <div className="e041673b36" data-figma="2020:42990" data-name="Filete" />
        <p className="e2afb0c5bd" data-figma="2020:42991">
          <Copy
            original={'¿Cuál es el mínimo?'}
            es={'¿Cuál es el mínimo?'}
            en={'Is there a minimum?'}
            pt={'Qual é o mínimo?'}
          />
        </p>
        <p className="e120843903" data-figma="2020:42992">
          ↗
        </p>
        <p className="ecaa135cd7" data-figma="2020:42993">
          <Copy
            original={'Compra mayorista desde 6 unidades por modelo.'}
            es={'Compra mayorista desde 6 unidades por modelo.'}
            en={'Wholesale orders start at 6 units per style.'}
            pt={'No atacado, a partir de 6 unidades por modelo.'}
          />
        </p>
      </button>
      <button
        className="eaddbe48b4"
        data-figma="2020:42995"
        data-name="Consulta / 1"
        aria-label="¿Qué tallas hay? ↗ Consulta las tallas disponibles por WhatsApp."
        type="button"
        data-action="Consulta / 1"
      >
        <div className="e041673b36" data-figma="2020:42996" data-name="Filete" />
        <p className="e2afb0c5bd" data-figma="2020:42997">
          <Copy
            original={'¿Qué tallas hay?'}
            es={'¿Qué tallas hay?'}
            en={'Which sizes are in stock?'}
            pt={'Quais tamanhos estão disponíveis?'}
          />
        </p>
        <p className="e120843903" data-figma="2020:42998">
          ↗
        </p>
        <p className="eef4fb8a23" data-figma="2020:42999">
          <Copy
            original={'Consulta las tallas disponibles por WhatsApp.'}
            es={'Consulta las tallas disponibles por WhatsApp.'}
            en={'Ask about available sizes on WhatsApp.'}
            pt={'Confira os tamanhos disponíveis pelo WhatsApp.'}
          />
        </p>
        <div
          className="ebddf2ef07"
          data-figma="2056:58790"
          data-name="Glifo / whatsapp · 2020:42999"
        >
          <div className="e053bd38fd" data-figma="I2056:58790;2052:53608" data-name="whatsapp">
            <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
          </div>
        </div>
      </button>
      <button
        className="e71d2fecc9"
        data-figma="2020:43001"
        data-name="Consulta / 2"
        aria-label="¿Cómo lo recibo? ↗ Retira en Concepción o pide despacho a tu comuna."
        type="button"
        data-action="Consulta / 2"
      >
        <div className="e041673b36" data-figma="2020:43002" data-name="Filete" />
        <p className="e2afb0c5bd" data-figma="2020:43003">
          <Copy
            original={'¿Cómo lo recibo?'}
            es={'¿Cómo lo recibo?'}
            en={'How do I receive it?'}
            pt={'Como recebo o pedido?'}
          />
        </p>
        <p className="e120843903" data-figma="2020:43004">
          ↗
        </p>
        <p className="ecaa135cd7" data-figma="2020:43005">
          <Copy
            original={'Retira en Concepción o pide despacho a tu comuna.'}
            es={'Retira en Concepción o pide despacho a tu comuna.'}
            en={'Pick up in Concepción or request delivery.'}
            pt={'Retire em Concepción ou peça o envio para sua cidade.'}
          />
        </p>
      </button>
    </div>
  );
}

export default function DesktopQuestions() {
  return (
    <div className="e732c69db5" data-figma="13:270" data-name="Preguntas frecuentes">
      <MaximalistaAyudaEscritorio className="e3fcbf8ce4" />
    </div>
  );
}
