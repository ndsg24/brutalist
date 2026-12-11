const imgIconoFast = '/design/icono-fast-5e59563fb367b484.svg';

export default function MobileDarkHeader() {
  return (
    <div className="ef4ada4371" data-figma="61:11003" data-name="Cabecera · Maximalista">
      <div className="e064a7a65d" data-figma="113:33068" data-name="Barra / Maximalista">
        <div className="e6dc313646" data-figma="113:33069" data-name="Marca / Maximalista">
          <p className="ee90671e43" data-figma="I113:33069;13:204">
            CONCE
          </p>
          <p className="e01610a826" data-figma="I113:33069;13:205">
            .
          </p>
          <p className="ed20f5ae1c" data-figma="I113:33069;13:206">
            OUTLET
          </p>
        </div>
        <a
          className="ef73fa9478"
          data-figma="113:33073"
          data-name="Inicio"
          aria-label="Inicio"
          href="#inicio"
        >
          <div className="e041c3e3f5" data-figma="2103:143769" data-name="Activa · Inicio" />
        </a>
        <button
          className="eb9db7ad1d"
          data-figma="113:33074"
          data-name="Abrir menú"
          aria-label="Abrir menú"
          type="button"
          data-action="Abrir menú"
        >
          <div className="ee6696a011" data-figma="I113:33074;111:30945" data-name="Icono / fast">
            <img alt="" className="e0b91ac6d0" src={imgIconoFast} />
          </div>
        </button>
      </div>
    </div>
  );
}
