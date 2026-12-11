const imgIconoFast = '/design/icono-fast-5e59563fb367b484.svg';

export default function MobileHeader() {
  return (
    <div className="ef4ada4371" data-figma="61:19495" data-name="Cabecera · Maximalista">
      <div className="e064a7a65d" data-figma="113:32793" data-name="Barra / Maximalista">
        <div className="e6dc313646" data-figma="113:32794" data-name="Marca / Maximalista">
          <p className="ee90671e43" data-figma="I113:32794;13:204">
            CONCE
          </p>
          <p className="e01610a826" data-figma="I113:32794;13:205">
            .
          </p>
          <p className="ed20f5ae1c" data-figma="I113:32794;13:206">
            OUTLET
          </p>
        </div>
        <a
          className="ef73fa9478"
          data-figma="113:32798"
          data-name="Inicio"
          aria-label="Inicio"
          href="#inicio"
        >
          <div className="e041c3e3f5" data-figma="2103:143701" data-name="Activa · Inicio" />
        </a>
        <button
          className="eb9db7ad1d"
          data-figma="113:32799"
          data-name="Abrir menú"
          aria-label="Abrir menú"
          type="button"
          data-action="Abrir menú"
        >
          <div className="ee6696a011" data-figma="I113:32799;111:30945" data-name="Icono / fast">
            <img alt="" className="e0b91ac6d0" src={imgIconoFast} />
          </div>
        </button>
      </div>
    </div>
  );
}
