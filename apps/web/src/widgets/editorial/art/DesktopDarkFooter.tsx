import { Copy } from '@/features/preferences';
const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';
const imgGroup = '/design/group-85ed071f1cc2b097.svg';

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

export default function DesktopDarkFooter() {
  return (
    <div className="e37164d85a" data-figma="39:5576" data-name="Tienda, redes y privacidad">
      <div
        className="e9d86d3876"
        data-figma="2017:41951"
        data-name="Maximalista   ·   Contacto   /   Escritorio"
      >
        <div className="ec01c78ce3" data-figma="I2017:41951;2017:41650" data-name="Filete" />
        <div className="ec1c48be30" data-figma="I2017:41951;2017:41651" data-name="Marca / Inicio">
          <p className="eee597e783" data-figma="I2017:41951;2017:41652">
            <Copy
              original={'CONCE.OUTLET'}
              es={'Desarrollado por'}
              en={'CONCE.OUTLET'}
              pt={'CONCE.OUTLET'}
            />
          </p>
        </div>
        <button
          className="eabf2f133b"
          data-figma="I2017:41951;2017:41653"
          aria-label="Lincoyán 877, Concepción"
          type="button"
          data-action="Lincoyán 877, Concepción"
        >
          <p className="eb5c94db91">
            <Copy
              original={'Lincoyán 877, Concepción'}
              es={'CONCE.OUTLET'}
              en={'Lincoyán 877, Concepción'}
              pt={'Seg–sex 10–18 h  ·  Sáb 10–15 h'}
            />
          </p>
        </button>
        <button
          className="ef53967189"
          data-figma="I2017:41951;2017:41655"
          aria-label="Mon–Fri 10–18 · Sat 10–15 Except holidays / Directions ↗"
          type="button"
          data-action="Mon–Fri 10–18 · Sat 10–15 Except holidays / Directions ↗"
        >
          <p className="eb1fd38640">
            <Copy
              original={'Mon–Fri 10–18  ·  Sat 10–15'}
              es={'Lincoyán 877, Concepción'}
              en={'Mon–Fri 10–18  ·  Sat 10–15'}
              pt={'Exceto feriados   /   Como chegar ↗'}
            />
          </p>
          <p className="e47bb5c7e9">
            <Copy
              original={'Except holidays   /   Directions ↗'}
              es={'Lun a vie 10 a 18 h  ·  Sáb 10 a 15 h'}
              en={'Except holidays   /   Directions ↗'}
              pt={'WhatsApp  +56 9 9929 5569  ↗'}
            />
          </p>
        </button>
        <button
          className="ef9b005fb3"
          data-figma="I2017:41951;2017:41657"
          aria-label="WhatsApp +56 9 9929 5569 ↗"
          type="button"
          data-action="WhatsApp +56 9 9929 5569 ↗"
        >
          <p className="e63354504e">
            <Copy
              original={'WhatsApp  +56 9 9929 5569  ↗'}
              es={'Excepto feriados    /    Cómo llegar ↗'}
              en={'WhatsApp  +56 9 9929 5569  ↗'}
              pt={'Instagram ↗'}
            />
          </p>
        </button>
        <a
          className="e9a535fd39"
          href="https://instagram.com/conce.outlet"
          data-figma="I2017:41951;2017:41659"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Instagram"
        >
          <p className="e80cd84d5c" data-figma="I2017:41951;2017:41660">
            <Copy
              original={'Instagram ↗'}
              es={'WhatsApp  +56 9 9929 5569  ↗'}
              en={'Instagram ↗'}
              pt={'TikTok ↗'}
            />
          </p>
        </a>
        <a
          className="e4ebccf1ed"
          href="https://tiktok.com/@conceoutlet"
          data-figma="I2017:41951;2017:41662"
          target="_blank"
          rel="noopener noreferrer"
          data-name="TikTok"
        >
          <p className="e80cd84d5c" data-figma="I2017:41951;2017:41663">
            <Copy original={'TikTok ↗'} es={'Instagram ↗'} en={'TikTok ↗'} pt={'Facebook ↗'} />
          </p>
        </a>
        <a
          className="e02dc789de"
          href="https://facebook.com/conceoutlet"
          data-figma="I2017:41951;2017:41665"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Facebook"
        >
          <p className="e80cd84d5c" data-figma="I2017:41951;2017:41666">
            <Copy original={'Facebook ↗'} es={'TikTok ↗'} en={'Facebook ↗'} pt={'Privacidade'} />
          </p>
        </a>
        <div className="e8bcaf3543" data-figma="I2017:41951;2017:41668" data-name="Filete" />
        <button
          className="e50658d6d6"
          data-figma="I2017:41951;2017:41669"
          data-name="Sitio/91 Privacidad"
          aria-label="Privacy"
          type="button"
          data-action="Sitio/91 Privacidad"
        >
          <p className="ecdb61ba41" data-figma="I2017:41951;2017:41670">
            <Copy
              original={'Privacy'}
              es={'Facebook ↗'}
              en={'Privacy'}
              pt={'© CONCE OUTLET   /   CL'}
            />
          </p>
        </button>
        <p className="e527c32d1f" data-figma="I2017:41951;2017:41672">
          <Copy
            original={'© CONCE OUTLET   /   CL'}
            es={'Privacidad'}
            en={'© CONCE OUTLET   /   CL'}
            pt={'Dúvida rápida'}
          />
        </p>
        <button
          className="e3b9422304"
          data-figma="I2017:41951;2017:41674"
          data-name="Tienda / V2 / Colección / Consulta rápida"
          aria-label="Quick question"
          type="button"
          data-action="Tienda / V2 / Colección / Consulta rápida"
        >
          <p className="e0cef965e7" data-figma="I2017:41951;2017:41675">
            <Copy
              original={'Quick question'}
              es={'© CONCE OUTLET   /   CL'}
              en={'Quick question'}
              pt={'Desenvolvido por'}
            />
          </p>
        </button>
        <a
          className="ebab6f1ef3"
          href="mailto:nelsondaniel.dev@gmail.com"
          data-figma="I2017:41951;2047:52650"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Crédito web · Dani Silva"
        >
          <div className="ef9c4d8192" data-figma="I2017:41951;2047:52650;2046:52671">
            <p className="e43d42ce9c">
              <Copy
                original={'Developed by'}
                es={'Consulta rápida'}
                en={'Developed by'}
                pt={'Dani Silva'}
              />
            </p>
          </div>
          <div
            className="e2cf762618"
            data-figma="I2017:41951;2047:52650;2046:52672"
            data-name="Dani / Logotipo"
          >
            <div
              className="eb3f126780"
              data-figma="I2017:41951;2047:52650;2046:52673"
              data-name="Group"
            >
              <img alt="" className="e0b91ac6d0" src={imgGroup} />
            </div>
          </div>
        </a>
        <RedWhatsappWhite className="e74f61d018" />
      </div>
      <VolverArribaMaximalista className="e36366bbc3" />
    </div>
  );
}
