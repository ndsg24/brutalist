import { Copy } from '@/features/preferences';
const imgRetratoArielRobles = '/design/retrato-ariel-robles-7642d36c5dd6bfd2.png';

export default function DesktopDarkStory() {
  return (
    <div className="e17db8132b" data-figma="39:5555" data-name="Historia / Ariel Robles">
      <div
        className="eceebf1507"
        data-figma="2016:36467"
        data-name="Maximalista   ·   Historia   /   Escritorio"
      >
        <div className="story-portrait">
          <div
            className="eefdc1fd61"
            data-figma="I2016:36467;2016:36291"
            data-name="Retrato / Ariel Robles"
          >
            <picture>
              <source media="(min-width:1441px)" srcSet="/design/ariel-robles-original.jpg" />
              <img alt="" className="ea179b8695" src={imgRetratoArielRobles} />
            </picture>
          </div>
          <div className="e557afab0a" data-figma="I2016:36467;2016:36292">
            <div className="e410156db7">
              <div className="e90c1e3243" data-name="CCP  /  2020">
                <p className="e8546160cf" data-figma="I2016:36467;2016:36293">{`CCP  /  2020`}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="story-copy">
          <p className="e1b189fe21" data-figma="I2016:36467;2016:36302">
            <Copy
              original={'OUR STORY   /   CONCEPCIÓN'}
              es={'NUESTRA HISTORIA    /    CONCEPCIÓN'}
              en={'OUR STORY   /   CONCEPCIÓN'}
              pt={'NOSSA HISTÓRIA   /   CONCEPCIÓN'}
            />
          </p>
          <p className="e427080720" data-figma="I2016:36467;2016:36303">
            <Copy
              original={'FROM CONCE TO CHILE'}
              es={'DE CONCE PARA CHILE'}
              en={'FROM CONCE TO CHILE'}
              pt={'DE CONCE PARA O CHILE'}
            />
          </p>
          <p className="e336e31760" data-figma="I2016:36467;2016:36304">
            <Copy
              original={'Ariel Robles  ·  Founder'}
              es={'Ariel Robles  ·  Fundador'}
              en={'Ariel Robles  ·  Founder'}
              pt={'Ariel Robles  ·  Fundador'}
            />
          </p>
          <p className="efcaf7f406" data-figma="I2016:36467;2016:36307">
            <Copy
              original={
                'In 2020, Ariel sold socks from home. He wanted more people to be able to buy well-known brands at a fair price.'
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
          <p className="e767abe0c2" data-figma="I2016:36467;2016:36308">
            <Copy
              original={
                'He opened Conce Outlet in Concepción in 2023. Today he connects stores across Chile with brands clearing their inventory.'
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
            data-figma="I2016:36467;2016:36309"
            data-name="Sitio/72 Visitar la tienda"
            aria-label="Visit our store →"
            href="#tienda"
          >
            <p className="e1e45f44f9" data-figma="I2016:36467;2016:36310">
              <Copy
                original={'Visit our store →'}
                es={'Visitar la tienda   →'}
                en={'Visit our store →'}
                pt={'Visite a loja →'}
              />
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
