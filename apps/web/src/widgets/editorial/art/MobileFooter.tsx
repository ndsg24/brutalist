import { Copy } from '@/features/preferences';
const imgDaniIsotipo = '/design/dani-isotipo-8d1513a4489e3294.svg';
const imgWhatsapp = '/design/whatsapp-9c7cdba8ab5e11fb.svg';

function VolverArribaMaximalista({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e9a4ed6e0b'}
      data-figma="2064:57914"
      data-name="Volver arriba / Maximalista"
    >
      <div className="e8c6f7df16" data-figma="2064:57915" data-name="Botón">
        <p className="ee90f8eabd" data-figma="2064:57916">
          ↑
        </p>
      </div>
    </div>
  );
}

function DaniFirmaWebCarbonCompacta({ className }: { className?: string }) {
  return (
    <a
      className={className || 'e204491086'}
      href="mailto:nelsondaniel.dev@gmail.com"
      data-figma="2046:52680"
      target="_blank"
      rel="noopener noreferrer"
      data-name="Dani / Firma web / Carbón / Compacta"
    >
      <div className="e3b75991c2" data-figma="2046:52681">
        <p className="e43d42ce9c">
          <Copy
            original={'Desarrollado por'}
            es={'Desarrollado por'}
            en={'CONCE.OUTLET'}
            pt={'CONCE.OUTLET'}
          />
        </p>
      </div>
      <div className="eb0c7e0144" data-figma="2046:52682" data-name="Dani / Isotipo">
        <img alt="" className="e0b91ac6d0" src={imgDaniIsotipo} />
      </div>
      <div className="ef13fd17cc" data-figma="2046:52684">
        <p className="e43d42ce9c">
          <Copy
            original={'Dani Silva'}
            es={'Dani Silva'}
            en={'Dani Silva'}
            pt={'Lincoyán 877, Concepción'}
          />
        </p>
      </div>
    </a>
  );
}

function MaximalistaContactoMovil({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e79364f4e2'}
      data-figma="2017:41677"
      data-name="Maximalista   ·   Contacto   /   Móvil"
    >
      <div className="eb1637ed5c" data-figma="2017:41678" data-name="Filete" />
      <div className="eed7ca8c58" data-figma="2017:41679" data-name="Marca / Inicio">
        <p className="e6c0504f25" data-figma="2017:41680">
          <Copy
            original={'CONCE.OUTLET'}
            es={'CONCE.OUTLET'}
            en={'Lincoyán 877, Concepción'}
            pt={'Seg–sex 10–18 h  ·  Sáb 10–15 h'}
          />
        </p>
      </div>
      <button
        className="e212dccd05"
        data-figma="2017:41681"
        aria-label="Lincoyán 877, Concepción"
        type="button"
        data-action="Lincoyán 877, Concepción"
      >
        <p className="e7ebf03bbd">
          <Copy
            original={'Lincoyán 877, Concepción'}
            es={'Lincoyán 877, Concepción'}
            en={'Mon–Fri 10–18  ·  Sat 10–15'}
            pt={'Exceto feriados   /   Como chegar ↗'}
          />
        </p>
      </button>
      <button
        className="e85c8e51e1"
        data-figma="2017:41683"
        aria-label="Lun a vie 10 a 18 h · Sáb 10 a 15 h Excepto feriados / Cómo llegar ↗"
        type="button"
        data-action="Lun a vie 10 a 18 h · Sáb 10 a 15 h Excepto feriados / Cómo llegar ↗"
      >
        <p className="e39c2b7646">
          <Copy
            original={'Lun a vie 10 a 18 h  ·  Sáb 10 a 15 h'}
            es={'Lun a vie 10 a 18 h  ·  Sáb 10 a 15 h'}
            en={'Except holidays   /   Directions ↗'}
            pt={'WhatsApp  +56 9 9929 5569  ↗'}
          />
        </p>
        <p className="e6370197f3">
          <Copy
            original={'Excepto feriados    /    Cómo llegar ↗'}
            es={'Excepto feriados    /    Cómo llegar ↗'}
            en={'WhatsApp  +56 9 9929 5569  ↗'}
            pt={'Instagram ↗'}
          />
        </p>
      </button>
      <button
        className="e4b0b8fa94"
        data-figma="2017:41685"
        aria-label="WhatsApp +56 9 9929 5569 ↗"
        type="button"
        data-action="WhatsApp +56 9 9929 5569 ↗"
      >
        <p className="e6370197f3">
          <Copy
            original={'WhatsApp  +56 9 9929 5569  ↗'}
            es={'WhatsApp  +56 9 9929 5569  ↗'}
            en={'Instagram ↗'}
            pt={'TikTok ↗'}
          />
        </p>
      </button>
      <a
        className="e26683ab97"
        href="https://instagram.com/conce.outlet"
        data-figma="2017:41687"
        target="_blank"
        rel="noopener noreferrer"
        data-name="Instagram"
      >
        <p className="effaa92b3f" data-figma="2017:41688">
          <Copy original={'Instagram ↗'} es={'Instagram ↗'} en={'TikTok ↗'} pt={'Facebook ↗'} />
        </p>
      </a>
      <a
        className="e19962c8f7"
        href="https://tiktok.com/@conceoutlet"
        data-figma="2017:41690"
        target="_blank"
        rel="noopener noreferrer"
        data-name="TikTok"
      >
        <p className="effaa92b3f" data-figma="2017:41691">
          <Copy original={'TikTok ↗'} es={'TikTok ↗'} en={'Facebook ↗'} pt={'Privacidade'} />
        </p>
      </a>
      <a
        className="ead8dcb669"
        href="https://facebook.com/conceoutlet"
        data-figma="2017:41693"
        target="_blank"
        rel="noopener noreferrer"
        data-name="Facebook"
      >
        <p className="effaa92b3f" data-figma="2017:41694">
          <Copy
            original={'Facebook ↗'}
            es={'Facebook ↗'}
            en={'Privacy'}
            pt={'© CONCE OUTLET   /   CL'}
          />
        </p>
      </a>
      <div className="e823cd57e9" data-figma="2017:41696" data-name="Filete" />
      <button
        className="e740494b4d"
        data-figma="2017:41697"
        data-name="Sitio/91 Privacidad"
        aria-label="Privacidad"
        type="button"
        data-action="Sitio/91 Privacidad"
      >
        <p className="eb720c2de9" data-figma="2017:41698">
          <Copy
            original={'Privacidad'}
            es={'Privacidad'}
            en={'© CONCE OUTLET   /   CL'}
            pt={'Dúvida rápida'}
          />
        </p>
      </button>
      <p className="ebff5c2cc3" data-figma="2017:41700">
        <Copy
          original={'© CONCE OUTLET   /   CL'}
          es={'© CONCE OUTLET   /   CL'}
          en={'Quick question'}
          pt={'Desenvolvido por'}
        />
      </p>
      <button
        className="e972b434e5"
        data-figma="2017:41701"
        data-name="Tienda / V2 / Colección / Consulta rápida"
        aria-label="Consulta rápida"
        type="button"
        data-action="Tienda / V2 / Colección / Consulta rápida"
      >
        <p className="e01c9e3758" data-figma="2017:41702">
          <Copy
            original={'Consulta rápida'}
            es={'Consulta rápida'}
            en={'Developed by'}
            pt={'Dani Silva'}
          />
        </p>
      </button>
      <DaniFirmaWebCarbonCompacta className="e4c6151123" />
      <button
        className="eb20b8496f"
        data-figma="2054:56591"
        data-name="Glifo / whatsapp"
        aria-label="Glifo / whatsapp"
        type="button"
        data-action="Glifo / whatsapp"
      >
        <div className="e87cfe1833" data-figma="I2054:56591;2052:53608" data-name="whatsapp">
          <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
        </div>
      </button>
    </div>
  );
}

export default function MobileFooter() {
  return (
    <div className="e37164d85a" data-figma="13:371" data-name="Tienda, redes y privacidad">
      <MaximalistaContactoMovil className="e1543c52dc" />
      <VolverArribaMaximalista className="e84e54fc34" />
    </div>
  );
}
