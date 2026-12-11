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

export default function MobileDarkQuestions() {
  return (
    <div className="e17db8132b" data-figma="39:5690" data-name="Preguntas frecuentes">
      <div
        className="e446aaeccd"
        data-figma="2020:43296"
        data-name="Maximalista   ·   Ayuda   /   Móvil"
      >
        <p className="edc40ad777" data-figma="I2020:43296;2020:43008">
          <Copy
            original={'Antes de comprar'}
            es={'Antes de comprar'}
            en={'Before you buy'}
            pt={'Antes de comprar'}
          />
        </p>
        <button
          className="e9b30c3458"
          data-figma="I2020:43296;2020:43009"
          data-name="Tienda / V2 / Colección / Ayuda"
          aria-label="Ajuda ↗"
          type="button"
          data-action="Tienda / V2 / Colección / Ayuda"
        >
          <p className="ea58ec3c60" data-figma="I2020:43296;2020:43010">
            <Copy original={'Ajuda  ↗'} es={'Ayuda  ↗'} en={'Help  ↗'} pt={'Ajuda  ↗'} />
          </p>
        </button>
        <button
          className="ee5175a403"
          data-figma="I2020:43296;2020:43012"
          data-name="Consulta / 0"
          aria-label="Qual é o mínimo? ↗ No atacado, a partir de 6 unidades por modelo."
          type="button"
          data-action="Consulta / 0"
        >
          <div className="e3c08f5009" data-figma="I2020:43296;2020:43013" data-name="Filete" />
          <p className="ebd7820978" data-figma="I2020:43296;2020:43014">
            <Copy
              original={'Qual é o mínimo?'}
              es={'¿Cuál es el mínimo?'}
              en={'Is there a minimum?'}
              pt={'Qual é o mínimo?'}
            />
          </p>
          <p className="eb99b86743" data-figma="I2020:43296;2020:43015">
            ↗
          </p>
          <p className="ef11a11306" data-figma="I2020:43296;2020:43016">
            <Copy
              original={'No atacado, a partir de 6 unidades por modelo.'}
              es={'Compra mayorista desde 6 unidades por modelo.'}
              en={'Wholesale orders start at 6 units per style.'}
              pt={'No atacado, a partir de 6 unidades por modelo.'}
            />
          </p>
        </button>
        <button
          className="ee9b5b7497"
          data-figma="I2020:43296;2020:43018"
          data-name="Consulta / 1"
          aria-label="Quais tamanhos estão disponíveis? ↗ Confira os tamanhos disponíveis pelo WhatsApp."
          type="button"
          data-action="Consulta / 1"
        >
          <div className="e3c08f5009" data-figma="I2020:43296;2020:43019" data-name="Filete" />
          <p className="ebd7820978" data-figma="I2020:43296;2020:43020">
            <Copy
              original={'Quais tamanhos estão disponíveis?'}
              es={'¿Qué tallas hay?'}
              en={'Which sizes are in stock?'}
              pt={'Quais tamanhos estão disponíveis?'}
            />
          </p>
          <p className="eb99b86743" data-figma="I2020:43296;2020:43021">
            ↗
          </p>
          <p className="e65c6c77b3" data-figma="I2020:43296;2020:43022">
            <Copy
              original={'Confira os tamanhos disponíveis pelo WhatsApp.'}
              es={'Consulta las tallas disponibles por WhatsApp.'}
              en={'Ask about available sizes on WhatsApp.'}
              pt={'Confira os tamanhos disponíveis pelo WhatsApp.'}
            />
          </p>
          <RedWhatsappWhite className="e4e44f48d1" />
        </button>
        <button
          className="eff9360c3c"
          data-figma="I2020:43296;2020:43024"
          data-name="Consulta / 2"
          aria-label="Como recebo o pedido? ↗ Retire em Concepción ou peça o envio para sua cidade."
          type="button"
          data-action="Consulta / 2"
        >
          <div className="e3c08f5009" data-figma="I2020:43296;2020:43025" data-name="Filete" />
          <p className="ebd7820978" data-figma="I2020:43296;2020:43026">
            <Copy
              original={'Como recebo o pedido?'}
              es={'¿Cómo lo recibo?'}
              en={'How do I receive it?'}
              pt={'Como recebo o pedido?'}
            />
          </p>
          <p className="eb99b86743" data-figma="I2020:43296;2020:43027">
            ↗
          </p>
          <p className="ef11a11306" data-figma="I2020:43296;2020:43028">
            <Copy
              original={'Retire em Concepción ou peça o envio para sua cidade.'}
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
