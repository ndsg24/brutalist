const imgIconoArrowUpRight = '/design/icono-arrow-up-right-06d4375d89897856.svg';
const imgIconoX = '/design/icono-x-1955e242af1683b6.svg';
const imgIconoGlobe = '/design/icono-globe-a9e8039feaccef6c.svg';
const imgApariencia = '/design/apariencia-95ac98ceba21904c.svg';

function ExplorarMaximalistaVertical({ className }: { className?: string }) {
  return (
    <div
      className={className || 'ef1c1d840a'}
      data-figma="112:30991"
      data-name="Explorar / Maximalista / Vertical"
    >
      <div className="eb6474e4c8" data-figma="112:30992" data-name="Enlace · cat">
        <p className="ed4a002888" data-figma="112:30993">
          Catálogo
        </p>
        <div className="e4aa34da08" data-figma="112:30994" data-name="Icono / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconoArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:30997" data-name="Filete" />
      </div>
      <div className="eb0d61e308" data-figma="112:30998" data-name="Enlace · brands">
        <p className="ed4a002888" data-figma="112:30999">
          Marcas
        </p>
        <div className="e4aa34da08" data-figma="112:31000" data-name="Icono / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconoArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31003" data-name="Filete" />
      </div>
      <div className="e2e1bcf423" data-figma="112:31004" data-name="Enlace · people">
        <p className="ed4a002888" data-figma="112:31005">
          Comunidad
        </p>
        <div className="e4aa34da08" data-figma="112:31006" data-name="Icono / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconoArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31009" data-name="Filete" />
      </div>
      <div className="e0bab48621" data-figma="112:31010" data-name="Enlace · story">
        <p className="ed4a002888" data-figma="112:31011">
          Historia
        </p>
        <div className="e4aa34da08" data-figma="112:31012" data-name="Icono / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconoArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31015" data-name="Filete" />
      </div>
      <div className="e9ef8564ae" data-figma="112:31016" data-name="Enlace · buy">
        <p className="ea576b8a0e" data-figma="112:31017">
          Pedido mayorista
        </p>
        <div className="e4aa34da08" data-figma="112:31018" data-name="Icono / arrow-up-right">
          <img alt="" className="e0b91ac6d0" src={imgIconoArrowUpRight} />
        </div>
        <div className="ed9529af3b" data-figma="112:31021" data-name="Filete" />
      </div>
      <div className="e25b7d4b0c" data-figma="112:31022" data-name="Enlace · help">
        <p className="ea045e3123" data-figma="112:31023">
          Cómo comprar
        </p>
      </div>
      <div className="e7911d791c" data-figma="112:31024" data-name="Enlace · stock">
        <p className="ea045e3123" data-figma="112:31025">
          Proveedores
        </p>
      </div>
      <div className="e72aef9acb" data-figma="112:31026" data-name="Enlace · store">
        <p className="ea045e3123" data-figma="112:31027">
          Tienda
        </p>
      </div>
      <div className="eee5d5db43" data-figma="112:31028" data-name="Enlace · quick">
        <p className="ea045e3123" data-figma="112:31029">
          Consulta rápida
        </p>
      </div>
      <div className="eefedb452c" data-figma="112:31030" data-name="Enlace · whats">
        <p className="ea045e3123" data-figma="112:31031">
          Contacto
        </p>
      </div>
      <div className="e88e5b2eb7" data-figma="112:31032" data-name="Enlace · list">
        <p className="ea045e3123" data-figma="112:31033">
          Mi lista
        </p>
      </div>
      <div className="e5f9531437" data-figma="112:31034" data-name="Enlace · home">
        <p className="ea045e3123" data-figma="112:31035">
          Inicio
        </p>
        <div className="ed8bc46781" data-figma="2102:61707" data-name="Activa · Inicio" />
      </div>
    </div>
  );
}

export default function MobileMenu() {
  return (
    <div className="e62ed17775" data-figma="61:19548" data-name="Menú completo · Maximalista">
      <div className="e064a7a65d" data-figma="113:32815" data-name="Menú / Cabecera de Maximalista">
        <div className="e6dc313646" data-figma="113:32816" data-name="Marca / Maximalista">
          <p className="ee90671e43" data-figma="I113:32816;13:204">
            CONCE
          </p>
          <p className="e01610a826" data-figma="I113:32816;13:205">
            .
          </p>
          <p className="ed20f5ae1c" data-figma="I113:32816;13:206">
            OUTLET
          </p>
        </div>
        <a
          className="e7233977da"
          data-figma="113:32820"
          data-name="Inicio"
          aria-label="Inicio"
          href="#inicio"
        ></a>
        <button
          className="eb9db7ad1d"
          data-figma="113:32821"
          data-name="Cerrar menú"
          aria-label="Cerrar menú"
          type="button"
          data-action="Cerrar menú"
        >
          <div className="ee6696a011" data-figma="I113:32821;111:30948" data-name="Icono / x">
            <img alt="" className="e0b91ac6d0" src={imgIconoX} />
          </div>
        </button>
        <div className="e4a1ae67a8" data-figma="113:32825" data-name="Controles / Maximalista">
          <button
            className="eb986e7640"
            data-figma="I113:32825;111:30923"
            data-name="Idioma"
            aria-label="ES"
            type="button"
            data-action="Idioma"
          >
            <div className="ef6e8c76a5" data-figma="I113:32825;111:30924" data-name="Banda" />
            <div className="e3a343e1c7" data-figma="I113:32825;111:30925" data-name="Icono / globe">
              <img alt="" className="e0b91ac6d0" src={imgIconoGlobe} />
            </div>
            <p className="e63aff5d1c" data-figma="I113:32825;111:30929">
              ES
            </p>
          </button>
          <button
            className="ec6c31720c"
            data-figma="I113:32825;111:30930"
            data-name="Apariencia"
            aria-label="Apariencia"
            type="button"
            data-action="Apariencia"
          >
            <img alt="" className="e0b91ac6d0" src={imgApariencia} />
          </button>
        </div>
      </div>
      <ExplorarMaximalistaVertical className="e77ddbe0be" />
      <a
        className="e1c1bc47c1"
        data-figma="113:32883"
        data-name="Abrir / cat"
        aria-label="Catálogo"
        href="/catalogo"
      ></a>
      <a
        className="ef3cfef4aa"
        data-figma="113:32884"
        data-name="Abrir / brands"
        aria-label="Marcas"
        href="#marcas"
      ></a>
      <a
        className="e108a0580b"
        data-figma="113:32885"
        data-name="Abrir / people"
        aria-label="Comunidad"
        href="#comunidad"
      ></a>
      <a
        className="e1844ecf88"
        data-figma="113:32886"
        data-name="Abrir / story"
        aria-label="Historia"
        href="#historia"
      ></a>
      <a
        className="e28b5a3f8e"
        data-figma="113:32887"
        data-name="Abrir / buy"
        aria-label="Cómo comprar"
        href="#como-comprar"
      ></a>
      <a
        className="efaa95aa09"
        data-figma="113:32888"
        data-name="Abrir / help"
        aria-label="Ayuda"
        href="#preguntas"
      ></a>
      <a
        className="e47ce28faf"
        data-figma="113:32889"
        data-name="Abrir / stock"
        aria-label="Proveedores"
        href="#proveedores"
      ></a>
      <a
        className="ead706a68e"
        data-figma="113:32890"
        data-name="Abrir / store"
        aria-label="Visitar tienda"
        href="#tienda"
      ></a>
      <button
        className="e66a76bde9"
        data-figma="113:32891"
        data-name="Abrir / quick"
        aria-label="Consulta rápida"
        type="button"
        data-action="Abrir / quick"
      ></button>
      <button
        className="e64a73eea4"
        data-figma="113:32892"
        data-name="Abrir / whats"
        aria-label="WhatsApp"
        type="button"
        data-action="Abrir / whats"
      ></button>
      <a
        className="e33dd6dc4c"
        data-figma="113:32893"
        data-name="Abrir / list"
        aria-label="Mi carrito"
        href="/carrito"
      ></a>
      <a
        className="e81bd1171d"
        data-figma="113:32894"
        data-name="Abrir / home"
        aria-label="Inicio"
        href="#inicio"
      ></a>
    </div>
  );
}
