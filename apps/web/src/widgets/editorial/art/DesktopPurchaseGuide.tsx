import { Copy } from '@/features/preferences';
function MaximalistaComoComprarEscritorio({ className }: { className?: string }) {
  return (
    <div
      className={className || 'ef69f2491c'}
      data-figma="2016:37829"
      data-name="Maximalista   ·   Cómo comprar   /   Escritorio"
    >
      <p className="e3ef0855e9" data-figma="2016:37839">
        <Copy
          original={'DEL LOCAL A TU NEGOCIO'}
          es={'DEL LOCAL A TU NEGOCIO'}
          en={'FROM US TO YOUR STORE'}
          pt={'DAQUI PARA SUA LOJA'}
        />
      </p>
      <button
        className="ea6f8bcafb"
        data-figma="2016:37840"
        data-name="Paso 01"
        aria-label="01 Elige modelos y tallas"
        type="button"
        data-action="Paso 01"
      >
        <div className="edc20ee3fb" data-figma="2016:37841" data-name="Filete" />
        <p className="e836f1007b" data-figma="2016:37842">
          01
        </p>
        <p className="e19029d38d" data-figma="2016:37843">
          <Copy
            original={'Elige modelos y tallas'}
            es={'Elige modelos y tallas'}
            en={'Choose styles and sizes'}
            pt={'Escolha modelos e tamanhos'}
          />
        </p>
      </button>
      <button
        className="e553065ed0"
        data-figma="2016:37845"
        data-name="Paso 02"
        aria-label="02 Confirma stock y precio"
        type="button"
        data-action="Paso 02"
      >
        <div className="edc20ee3fb" data-figma="2016:37846" data-name="Filete" />
        <p className="e836f1007b" data-figma="2016:37847">
          02
        </p>
        <p className="e19029d38d" data-figma="2016:37848">
          <Copy
            original={'Confirma stock y precio'}
            es={'Confirma stock y precio'}
            en={'Check stock and price'}
            pt={'Confirme estoque e preço'}
          />
        </p>
      </button>
      <button
        className="efc4b29104"
        data-figma="2016:37850"
        data-name="Paso 03"
        aria-label="03 Retira o pide despacho"
        type="button"
        data-action="Paso 03"
      >
        <div className="edc20ee3fb" data-figma="2016:37851" data-name="Filete" />
        <p className="e836f1007b" data-figma="2016:37852">
          03
        </p>
        <p className="e19029d38d" data-figma="2016:37853">
          <Copy
            original={'Retira o pide despacho'}
            es={'Retira o pide despacho'}
            en={'Pick up or request delivery'}
            pt={'Retire ou peça o envio'}
          />
        </p>
      </button>
      <a
        className="eb224d92c2"
        data-figma="2016:37855"
        data-name="Tienda / V2 / Colección / Armar pedido"
        aria-label="Armar pedido"
        href="/catalogo"
      >
        <p className="ed7684cf74" data-figma="2016:37856">
          <Copy
            original={'Armar pedido'}
            es={'Armar pedido'}
            en={'Start order'}
            pt={'Fazer pedido'}
          />
        </p>
      </a>
      <a
        className="ebd246fdbd"
        data-figma="2016:37858"
        data-name="Tienda / V2 / Colección / Preguntas frecuentes"
        aria-label="Preguntas frecuentes"
        href="#preguntas"
      >
        <p className="e3bd937a26" data-figma="2016:37859">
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

export default function DesktopPurchaseGuide() {
  return (
    <div className="e54039b3aa" data-figma="13:250" data-name="Cómo comprar">
      <MaximalistaComoComprarEscritorio className="e947fd5dd2" />
    </div>
  );
}
