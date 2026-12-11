import { Copy } from '@/features/preferences';
const imgRetratoArielRobles = '/design/retrato-ariel-robles-7642d36c5dd6bfd2-mobile.png';

function MaximalistaHistoriaMovil({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e3f18a4546'}
      data-figma="2016:36312"
      data-name="Maximalista   ·   Historia   /   Móvil"
    >
      <div className="e107cbd9b8" data-figma="2016:36313" data-name="Retrato / Ariel Robles">
        <img alt="" className="ea179b8695" src={imgRetratoArielRobles} />
      </div>
      <div className="e297980ac2" data-figma="2016:36314">
        <div className="e410156db7">
          <div className="efa11f0f18" data-name="CCP  /  2020">
            <p className="e0362c8add" data-figma="2016:36315">{`CCP  /  2020`}</p>
          </div>
        </div>
      </div>
      <p className="e3ebf166cb" data-figma="2016:36316">
        <Copy
          original={'NUESTRA HISTORIA    /    CONCEPCIÓN'}
          es={'NUESTRA HISTORIA    /    CONCEPCIÓN'}
          en={'OUR STORY   /   CONCEPCIÓN'}
          pt={'NOSSA HISTÓRIA   /   CONCEPCIÓN'}
        />
      </p>
      <p className="e5e8fc2586" data-figma="2016:36317">
        <Copy
          original={'DE CONCE PARA CHILE'}
          es={'DE CONCE PARA CHILE'}
          en={'FROM CONCE TO CHILE'}
          pt={'DE CONCE PARA O CHILE'}
        />
      </p>
      <p className="e129c80d86" data-figma="2016:36318">
        <Copy
          original={'Ariel Robles  ·  Fundador'}
          es={'Ariel Robles  ·  Fundador'}
          en={'Ariel Robles  ·  Founder'}
          pt={'Ariel Robles  ·  Fundador'}
        />
      </p>
      <p className="e2bf73f0b3" data-figma="2016:36319">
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
      <p className="e9ba6d527c" data-figma="2016:36320">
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
        className="ef58f856ef"
        data-figma="2016:36321"
        data-name="Sitio/72 Visitar la tienda"
        aria-label="Visitar la tienda →"
        href="#tienda"
      >
        <p className="ea58ec3c60" data-figma="2016:36322">
          <Copy
            original={'Visitar la tienda   →'}
            es={'Visitar la tienda   →'}
            en={'Visit our store →'}
            pt={'Visite a loja →'}
          />
        </p>
      </a>
    </div>
  );
}

export default function MobileStory() {
  return (
    <div className="e732c69db5" data-figma="33:852" data-name="Historia / Ariel Robles">
      <MaximalistaHistoriaMovil className="e2f17909ad" />
    </div>
  );
}
