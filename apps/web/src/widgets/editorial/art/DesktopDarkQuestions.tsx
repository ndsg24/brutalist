import { Copy } from '@/features/preferences';
const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';

function RedWhatsappWhite({ className }: { className?: string }) {
  return (
    <div
      className={className || 'edea9107c4'}
      data-figma="2052:53607"
      data-name="Red / whatsapp / white"
    >
      <div className="ecd52cc90c" data-figma="2052:53608" data-name="whatsapp">
        <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
      </div>
    </div>
  );
}

export default function DesktopDarkQuestions() {
  return (
    <div className="e17db8132b" data-figma="39:5567" data-name="Preguntas frecuentes">
      <div
        className="e3fcbf8ce4"
        data-figma="2020:43277"
        data-name="Maximalista   ·   Ayuda   /   Escritorio"
      >
        <p className="ead25636b6" data-figma="I2020:43277;2020:42978">
          <Copy
            original={'Before you buy'}
            es={'Antes de comprar'}
            en={'Before you buy'}
            pt={'Antes de comprar'}
          />
        </p>
        <button
          className="eda73518b7"
          data-figma="I2020:43277;2020:42980"
          data-name="Tienda / V2 / Colección / Ayuda"
          aria-label="Help ↗"
          type="button"
          data-action="Tienda / V2 / Colección / Ayuda"
        >
          <p className="e004bdaa4d" data-figma="I2020:43277;2020:42981">
            <Copy original={'Help  ↗'} es={'Ayuda  ↗'} en={'Help  ↗'} pt={'Ajuda  ↗'} />
          </p>
        </button>
        <button
          className="ebd094fa10"
          data-figma="I2020:43277;2020:42989"
          data-name="Consulta / 0"
          aria-label="Is there a minimum? ↗ Wholesale orders start at 6 units per style."
          type="button"
          data-action="Consulta / 0"
        >
          <div className="e041673b36" data-figma="I2020:43277;2020:42990" data-name="Filete" />
          <p className="e2afb0c5bd" data-figma="I2020:43277;2020:42991">
            <Copy
              original={'Is there a minimum?'}
              es={'¿Cuál es el mínimo?'}
              en={'Is there a minimum?'}
              pt={'Qual é o mínimo?'}
            />
          </p>
          <p className="e120843903" data-figma="I2020:43277;2020:42992">
            ↗
          </p>
          <p className="ecaa135cd7" data-figma="I2020:43277;2020:42993">
            <Copy
              original={'Wholesale orders start at 6 units per style.'}
              es={'Compra mayorista desde 6 unidades por modelo.'}
              en={'Wholesale orders start at 6 units per style.'}
              pt={'No atacado, a partir de 6 unidades por modelo.'}
            />
          </p>
        </button>
        <button
          className="eaddbe48b4"
          data-figma="I2020:43277;2020:42995"
          data-name="Consulta / 1"
          aria-label="Which sizes are in stock? ↗ Ask about available sizes on WhatsApp."
          type="button"
          data-action="Consulta / 1"
        >
          <div className="e041673b36" data-figma="I2020:43277;2020:42996" data-name="Filete" />
          <p className="e2afb0c5bd" data-figma="I2020:43277;2020:42997">
            <Copy
              original={'Which sizes are in stock?'}
              es={'¿Qué tallas hay?'}
              en={'Which sizes are in stock?'}
              pt={'Quais tamanhos estão disponíveis?'}
            />
          </p>
          <p className="e120843903" data-figma="I2020:43277;2020:42998">
            ↗
          </p>
          <p className="eef4fb8a23" data-figma="I2020:43277;2020:42999">
            <Copy
              original={'Ask about available sizes on WhatsApp.'}
              es={'Consulta las tallas disponibles por WhatsApp.'}
              en={'Ask about available sizes on WhatsApp.'}
              pt={'Confira os tamanhos disponíveis pelo WhatsApp.'}
            />
          </p>
          <RedWhatsappWhite className="ebddf2ef07" />
        </button>
        <button
          className="e71d2fecc9"
          data-figma="I2020:43277;2020:43001"
          data-name="Consulta / 2"
          aria-label="How do I receive it? ↗ Pick up in Concepción or request delivery."
          type="button"
          data-action="Consulta / 2"
        >
          <div className="e041673b36" data-figma="I2020:43277;2020:43002" data-name="Filete" />
          <p className="e2afb0c5bd" data-figma="I2020:43277;2020:43003">
            <Copy
              original={'How do I receive it?'}
              es={'¿Cómo lo recibo?'}
              en={'How do I receive it?'}
              pt={'Como recebo o pedido?'}
            />
          </p>
          <p className="e120843903" data-figma="I2020:43277;2020:43004">
            ↗
          </p>
          <p className="ecaa135cd7" data-figma="I2020:43277;2020:43005">
            <Copy
              original={'Pick up in Concepción or request delivery.'}
              es={'Retira en Concepción o pide despacho a tu comuna.'}
              en={'Pick up in Concepción or request delivery.'}
              pt={'Retire em Concepción ou peça o envio para sua cidade.'}
            />
          </p>
        </button>
      </div>
    </div>
  );
}
