import { Copy } from '@/features/preferences';
const imgRetratoArielRobles = '/design/retrato-ariel-robles-7642d36c5dd6bfd2.png';

function MaximalistaHistoriaEscritorio({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e5f85f9fde'}
      data-figma="2016:36290"
      data-name="Maximalista   ·   Historia   /   Escritorio"
    >
      <div className="story-portrait">
        <div className="eefdc1fd61" data-figma="2016:36291" data-name="Retrato / Ariel Robles">
          <picture>
            <source media="(min-width:1441px)" srcSet="/design/ariel-robles-original.jpg" />
            <img alt="" className="ea179b8695" src={imgRetratoArielRobles} />
          </picture>
        </div>
        <div className="e557afab0a" data-figma="2016:36292">
          <div className="e410156db7">
            <div className="e90c1e3243" data-name="CCP  /  2020">
              <p className="e8546160cf" data-figma="2016:36293">{`CCP  /  2020`}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="story-copy">
        <p className="ec15308314" data-figma="2016:36302">
          <Copy
            original={'NUESTRA HISTORIA    /    CONCEPCIÓN'}
            es={'NUESTRA HISTORIA    /    CONCEPCIÓN'}
            en={'OUR STORY   /   CONCEPCIÓN'}
            pt={'NOSSA HISTÓRIA   /   CONCEPCIÓN'}
          />
        </p>
        <p className="e90cf64320" data-figma="2016:36303">
          <Copy
            original={'DE CONCE PARA CHILE'}
            es={'DE CONCE PARA CHILE'}
            en={'FROM CONCE TO CHILE'}
            pt={'DE CONCE PARA O CHILE'}
          />
        </p>
        <p className="e9a9fcf952" data-figma="2016:36304">
          <Copy
            original={'Ariel Robles  ·  Fundador'}
            es={'Ariel Robles  ·  Fundador'}
            en={'Ariel Robles  ·  Founder'}
            pt={'Ariel Robles  ·  Fundador'}
          />
        </p>
        <p className="edc62f6d50" data-figma="2016:36307">
          <Copy
            original={
              'Ariel empezó vendiendo calcetines desde su casa en 2020. Quería que más personas pudieran comprar marcas conocidas a buen precio.'
            }
            es={
              'Ariel empezó vendiendo calcetines desde su casa en 2020. Quería que más personas pudieran comprar marcas conocidas a buen precio.'
            }
            en={
              'In 2020, Ariel sold socks from home. He wanted more people to be able to buy well-known brands at a fair price.'
            }
            pt={
              'Em 2020, Ariel vendia meias em casa. Ele queria tornar as marcas conhecidas acessíveis a mais pessoas.'
            }
          />
        </p>
        <p className="ecfbd22976" data-figma="2016:36308">
          <Copy
            original={
              'En 2023 abrió Conce Outlet en Concepción. Hoy conecta a tiendas de todo Chile con marcas que buscan liquidar su inventario.'
            }
            es={
              'En 2023 abrió Conce Outlet en Concepción. Hoy conecta a tiendas de todo Chile con marcas que buscan liquidar su inventario.'
            }
            en={
              'He opened Conce Outlet in Concepción in 2023. Today he connects stores across Chile with brands clearing their inventory.'
            }
            pt={
              'Em 2023, ele abriu a Conce Outlet em Concepción. Hoje, conecta lojas de todo o Chile a marcas que querem liquidar seus estoques.'
            }
          />
        </p>
        <a
          className="e65e3cfd16"
          data-figma="2016:36309"
          data-name="Sitio/72 Visitar la tienda"
          aria-label="Visitar la tienda →"
          href="#tienda"
        >
          <p className="e9fd5aae3c" data-figma="2016:36310">
            <Copy
              original={'Visitar la tienda   →'}
              es={'Visitar la tienda   →'}
              en={'Visit our store →'}
              pt={'Visite a loja →'}
            />
          </p>
        </a>
      </div>
    </div>
  );
}

export default function DesktopStory() {
  return (
    <div className="e732c69db5" data-figma="33:787" data-name="Historia / Ariel Robles">
      <MaximalistaHistoriaEscritorio className="e927dba6d8" />
    </div>
  );
}
