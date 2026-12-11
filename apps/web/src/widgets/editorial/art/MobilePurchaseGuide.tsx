import { Copy } from '@/features/preferences';
function MaximalistaComoComprarMovil({ className }: { className?: string }) {
  return (
    <div
      className={className || 'eb0da1b3c0'}
      data-figma="2016:37861"
      data-name="Maximalista   ·   Cómo comprar   /   Móvil"
    >
      <p className="e47f0ec8b1" data-figma="2016:37862">
        <Copy
          original={'DEL LOCAL A TU NEGOCIO'}
          es={'DEL LOCAL A TU NEGOCIO'}
          en={'FROM US TO YOUR STORE'}
          pt={'DAQUI PARA SUA LOJA'}
        />
      </p>
      <button
        className="e155b8a413"
        data-figma="2016:37863"
        data-name="Paso 01"
        aria-label="01 Elige modelos y tallas ↗"
        type="button"
        data-action="Paso 01"
      >
        <div className="ea230ab90b" data-figma="2016:37864" data-name="Filete" />
        <p className="ea02aaee7a" data-figma="2016:37865">
          01
        </p>
        <p className="ea69ff24f2" data-figma="2016:37866">
          <Copy
            original={'Elige modelos y tallas'}
            es={'Elige modelos y tallas'}
            en={'Choose styles and sizes'}
            pt={'Escolha modelos e tamanhos'}
          />
        </p>
        <p className="e641a0bef2" data-figma="2016:37867">
          ↗
        </p>
      </button>
      <button
        className="e05697bb6c"
        data-figma="2016:37869"
        data-name="Paso 02"
        aria-label="02 Confirma stock y precio ↗"
        type="button"
        data-action="Paso 02"
      >
        <div className="ea230ab90b" data-figma="2016:37870" data-name="Filete" />
        <p className="ea02aaee7a" data-figma="2016:37871">
          02
        </p>
        <p className="ea69ff24f2" data-figma="2016:37872">
          <Copy
            original={'Confirma stock y precio'}
            es={'Confirma stock y precio'}
            en={'Check stock and price'}
            pt={'Confirme estoque e preço'}
          />
        </p>
        <p className="e641a0bef2" data-figma="2016:37873">
          ↗
        </p>
      </button>
      <button
        className="ee16eee8be"
        data-figma="2016:37875"
        data-name="Paso 03"
        aria-label="03 Retira o pide despacho ↗"
        type="button"
        data-action="Paso 03"
      >
        <div className="ea230ab90b" data-figma="2016:37876" data-name="Filete" />
        <p className="ea02aaee7a" data-figma="2016:37877">
          03
        </p>
        <p className="ea69ff24f2" data-figma="2016:37878">
          <Copy
            original={'Retira o pide despacho'}
            es={'Retira o pide despacho'}
            en={'Pick up or request delivery'}
            pt={'Retire ou peça o envio'}
          />
        </p>
        <p className="e641a0bef2" data-figma="2016:37879">
          ↗
        </p>
      </button>
      <a
        className="ea2afab145"
        data-figma="2016:37881"
        data-name="Tienda / V2 / Colección / Armar pedido"
        aria-label="Armar pedido"
        href="/catalogo"
      >
        <p className="e01c9e3758" data-figma="2016:37882">
          <Copy
            original={'Armar pedido'}
            es={'Armar pedido'}
            en={'Start order'}
            pt={'Fazer pedido'}
          />
        </p>
      </a>
      <a
        className="ea3007bbcd"
        data-figma="2016:37884"
        data-name="Tienda / V2 / Colección / Preguntas frecuentes"
        aria-label="Preguntas frecuentes"
        href="#preguntas"
      >
        <p className="e1bf797419" data-figma="2016:37885">
          <Copy
            original={'Preguntas frecuentes'}
            es={'Preguntas frecuentes'}
            en={'Common questions'}
            pt={'Perguntas frequentes'}
          />
        </p>
      </a>
    </div>
  );
}

export default function MobilePurchaseGuide() {
  return (
    <div className="e54039b3aa" data-figma="13:332" data-name="Cómo comprar">
      <MaximalistaComoComprarMovil className="ee8799809f" />
    </div>
  );
}
