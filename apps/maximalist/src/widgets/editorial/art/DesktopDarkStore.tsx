import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';
const imgLocationRadius = '/design/location-radius-332c2a7de6a906a1.svg';
const imgLincoyanStore = '/design/lincoyan877-store-292917753c1d14fa.svg';

function WhiteWhatsAppMark({ className }: { className?: string }) {
  return (
    <div
      className={className || 'edea9107c4'}
      data-figma="2052:53607"
      data-name="Social / whatsapp / white"
    >
      <div className="ecd52cc90c" data-figma="2052:53608" data-name="whatsapp">
        <img alt="" className="e0b91ac6d0" src={imgWhatsapp} />
      </div>
    </div>
  );
}

export default function DesktopDarkStore() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e37164d85a" data-figma="39:5562" data-name="Visit / Lincoyán 877">
      <div
        className="e096e84eb2"
        data-figma="2017:38542"
        data-name="Maximalist   ·   Store   /   Desktop"
      >
        <p className="e2d74cf31e" data-figma="I2017:38542;2017:38388">
          <Copy message="pickupLocation" />
        </p>
        <p className="eecd9b64d7" data-figma="I2017:38542;2017:38389">
          Lincoyán 877
        </p>
        <div className="ed4b650e48" data-figma="I2017:38542;2017:38390">
          <p className="ead17ed70f">
            <Copy message="openingHours" />
          </p>
          <p className="e63354504e">
            <Copy message="holidays" />
          </p>
        </div>
        <div className="store-actions">
          <a
            data-press="paper"
            className="e57172d83f"
            href="https://www.google.com/maps/dir/?api=1&destination=Lincoy%C3%A1n%20877%2C%20Concepci%C3%B3n%2C%20Chile"
            data-figma="I2017:38542;2017:38391"
            target="_blank"
            rel="noopener noreferrer"
            data-name="Store / V2 / Collection / Directions"
          >
            <p className="e2e859beb2" data-figma="I2017:38542;2017:38392">
              <Copy message="directions" />
            </p>
          </a>
          <button
            data-press="secondary"
            className="e4be29c52b"
            data-figma="I2017:38542;2017:38393"
            data-name="WhatsApp  ↗"
            aria-label="WhatsApp ↗"
            type="button"
            data-action="whatsapp"
          >
            <WhiteWhatsAppMark className="edc24a44dd" />
            <p className="e5c2450f39" data-figma="I2017:38542;2017:38394">{`WhatsApp  ↗`}</p>
          </button>
        </div>
        <button
          className="ee508b0152"
          data-figma="I2017:38542;2017:38397"
          data-name="Open store details"
          aria-label={translate('openStoreDetails')}
          type="button"
          data-action="quick"
        ></button>
        <a
          className="e693d89a38"
          href="https://www.google.com/maps/search/?api=1&query=Lincoy%C3%A1n%20877%2C%20Concepci%C3%B3n%2C%20Chile"
          data-figma="I2017:38542;2025:43748"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Map / Lincoyán 877 · Maximalist"
        >
          <div className="ed7c1bd1b4" data-figma="I2017:38542;2025:43749">
            <div className="eb7ed8f644">
              <div className="e5dabf8457" data-name="Downtown Concepción / Diagram">
                <div
                  className="ecd42859da"
                  data-figma="I2017:38542;2025:43750"
                  data-name="City block"
                />
                <div
                  className="ed8b3f66fa"
                  data-figma="I2017:38542;2025:43751"
                  data-name="Texture"
                />
                <div
                  className="e5fa212e7f"
                  data-figma="I2017:38542;2025:43752"
                  data-name="Texture"
                />
                <div
                  className="e38a140ce9"
                  data-figma="I2017:38542;2025:43753"
                  data-name="Texture"
                />
                <div
                  className="ecd097eefe"
                  data-figma="I2017:38542;2025:43754"
                  data-name="City block"
                />
                <div
                  className="e210391cde"
                  data-figma="I2017:38542;2025:43755"
                  data-name="Texture"
                />
                <div
                  className="ef4117fb06"
                  data-figma="I2017:38542;2025:43756"
                  data-name="Texture"
                />
                <div
                  className="eac7cec0fd"
                  data-figma="I2017:38542;2025:43757"
                  data-name="Texture"
                />
                <div
                  className="e20a3c1f8a"
                  data-figma="I2017:38542;2025:43758"
                  data-name="City block"
                />
                <div
                  className="e9a7babcd3"
                  data-figma="I2017:38542;2025:43759"
                  data-name="Texture"
                />
                <div
                  className="e39ce6cf53"
                  data-figma="I2017:38542;2025:43760"
                  data-name="Texture"
                />
                <div
                  className="e62678be1e"
                  data-figma="I2017:38542;2025:43761"
                  data-name="Texture"
                />
                <div
                  className="e0fc6206fc"
                  data-figma="I2017:38542;2025:43762"
                  data-name="City block"
                />
                <div
                  className="eb88829fe7"
                  data-figma="I2017:38542;2025:43763"
                  data-name="Texture"
                />
                <div
                  className="eb0c018fde"
                  data-figma="I2017:38542;2025:43764"
                  data-name="Texture"
                />
                <div
                  className="eebabbd7e4"
                  data-figma="I2017:38542;2025:43765"
                  data-name="Texture"
                />
                <div
                  className="efa158740b"
                  data-figma="I2017:38542;2025:43766"
                  data-name="City block"
                />
                <div
                  className="efad117b15"
                  data-figma="I2017:38542;2025:43767"
                  data-name="Texture"
                />
                <div
                  className="e23d250b69"
                  data-figma="I2017:38542;2025:43768"
                  data-name="Texture"
                />
                <div
                  className="eb60bf9a65"
                  data-figma="I2017:38542;2025:43769"
                  data-name="Texture"
                />
                <div
                  className="e5385ee9ba"
                  data-figma="I2017:38542;2025:43770"
                  data-name="City block"
                />
                <div
                  className="e4515681bc"
                  data-figma="I2017:38542;2025:43771"
                  data-name="Texture"
                />
                <div
                  className="efdcd85f32"
                  data-figma="I2017:38542;2025:43772"
                  data-name="Texture"
                />
                <div
                  className="e6884a6873"
                  data-figma="I2017:38542;2025:43773"
                  data-name="Texture"
                />
                <div
                  className="eedb627037"
                  data-figma="I2017:38542;2025:43774"
                  data-name="City block"
                />
                <div
                  className="e7ae17fc00"
                  data-figma="I2017:38542;2025:43775"
                  data-name="Texture"
                />
                <div
                  className="e1ac8ea8cc"
                  data-figma="I2017:38542;2025:43776"
                  data-name="Texture"
                />
                <div
                  className="ee64d03097"
                  data-figma="I2017:38542;2025:43777"
                  data-name="Texture"
                />
                <div
                  className="e506e995c7"
                  data-figma="I2017:38542;2025:43778"
                  data-name="City block"
                />
                <div
                  className="ebd1165560"
                  data-figma="I2017:38542;2025:43779"
                  data-name="Texture"
                />
                <div
                  className="e51686b2f2"
                  data-figma="I2017:38542;2025:43780"
                  data-name="Texture"
                />
                <div
                  className="e1dc3b9f09"
                  data-figma="I2017:38542;2025:43781"
                  data-name="Texture"
                />
                <div
                  className="eeeb193f3e"
                  data-figma="I2017:38542;2025:43782"
                  data-name="City block"
                />
                <div
                  className="e30ba65a84"
                  data-figma="I2017:38542;2025:43783"
                  data-name="Texture"
                />
                <div
                  className="e36c98f1fe"
                  data-figma="I2017:38542;2025:43784"
                  data-name="Texture"
                />
                <div
                  className="e6b3251193"
                  data-figma="I2017:38542;2025:43785"
                  data-name="Texture"
                />
                <div
                  className="e5c9a8e1f9"
                  data-figma="I2017:38542;2025:43786"
                  data-name="City block"
                />
                <div
                  className="ebc6f1ce15"
                  data-figma="I2017:38542;2025:43787"
                  data-name="Texture"
                />
                <div
                  className="ec9470bfb4"
                  data-figma="I2017:38542;2025:43788"
                  data-name="Texture"
                />
                <div
                  className="e18911b495"
                  data-figma="I2017:38542;2025:43789"
                  data-name="Texture"
                />
                <div
                  className="e514df0918"
                  data-figma="I2017:38542;2025:43790"
                  data-name="City block"
                />
                <div
                  className="ef402d1d7c"
                  data-figma="I2017:38542;2025:43791"
                  data-name="Texture"
                />
                <div
                  className="e5e62ab076"
                  data-figma="I2017:38542;2025:43792"
                  data-name="Texture"
                />
                <div
                  className="e061b072bd"
                  data-figma="I2017:38542;2025:43793"
                  data-name="Texture"
                />
                <div
                  className="e0728774dc"
                  data-figma="I2017:38542;2025:43794"
                  data-name="City block"
                />
                <div
                  className="ef694ffb78"
                  data-figma="I2017:38542;2025:43795"
                  data-name="Texture"
                />
                <div
                  className="ea7c1cd65d"
                  data-figma="I2017:38542;2025:43796"
                  data-name="Texture"
                />
                <div
                  className="e05d0f3cd7"
                  data-figma="I2017:38542;2025:43797"
                  data-name="Texture"
                />
                <div
                  className="e19cc28c4c"
                  data-figma="I2017:38542;2025:43798"
                  data-name="City block"
                />
                <div
                  className="e92bf4523b"
                  data-figma="I2017:38542;2025:43799"
                  data-name="Texture"
                />
                <div
                  className="e140f9f3a4"
                  data-figma="I2017:38542;2025:43800"
                  data-name="Texture"
                />
                <div
                  className="e895333b77"
                  data-figma="I2017:38542;2025:43801"
                  data-name="Texture"
                />
                <div
                  className="e759b7ab07"
                  data-figma="I2017:38542;2025:43802"
                  data-name="City block"
                />
                <div
                  className="ec5e881c31"
                  data-figma="I2017:38542;2025:43803"
                  data-name="Texture"
                />
                <div
                  className="ed2d85ef45"
                  data-figma="I2017:38542;2025:43804"
                  data-name="Texture"
                />
                <div
                  className="e1f45527ae"
                  data-figma="I2017:38542;2025:43805"
                  data-name="Texture"
                />
                <div
                  className="e0e8f679c9"
                  data-figma="I2017:38542;2025:43806"
                  data-name="City block"
                />
                <div
                  className="ec0fafd3a4"
                  data-figma="I2017:38542;2025:43807"
                  data-name="Texture"
                />
                <div
                  className="ef36992ab9"
                  data-figma="I2017:38542;2025:43808"
                  data-name="Texture"
                />
                <div
                  className="e6c0166ba7"
                  data-figma="I2017:38542;2025:43809"
                  data-name="Texture"
                />
                <div
                  className="e8ff278495"
                  data-figma="I2017:38542;2025:43810"
                  data-name="City block"
                />
                <div
                  className="e323f6e7d0"
                  data-figma="I2017:38542;2025:43811"
                  data-name="Texture"
                />
                <div
                  className="e6d5a86860"
                  data-figma="I2017:38542;2025:43812"
                  data-name="Texture"
                />
                <div
                  className="e96132968a"
                  data-figma="I2017:38542;2025:43813"
                  data-name="Texture"
                />
                <div
                  className="efddf1f472"
                  data-figma="I2017:38542;2025:43814"
                  data-name="City block"
                />
                <div
                  className="efa359d80c"
                  data-figma="I2017:38542;2025:43815"
                  data-name="Texture"
                />
                <div
                  className="ebf917dfa3"
                  data-figma="I2017:38542;2025:43816"
                  data-name="Texture"
                />
                <div
                  className="ea08a54318"
                  data-figma="I2017:38542;2025:43817"
                  data-name="Texture"
                />
                <div
                  className="eb748b272a"
                  data-figma="I2017:38542;2025:43818"
                  data-name="City block"
                />
                <div
                  className="e55dc1554c"
                  data-figma="I2017:38542;2025:43819"
                  data-name="Texture"
                />
                <div
                  className="e2bd02259b"
                  data-figma="I2017:38542;2025:43820"
                  data-name="Texture"
                />
                <div
                  className="ea7b314900"
                  data-figma="I2017:38542;2025:43821"
                  data-name="Texture"
                />
                <div
                  className="e0fbd59bd9"
                  data-figma="I2017:38542;2025:43822"
                  data-name="Lincoyán"
                />
                <p className="e0dcdff825" data-figma="I2017:38542;2025:43823">
                  Las Heras
                </p>
                <p className="e615e748a3" data-figma="I2017:38542;2025:43824">
                  Av. Los Carrera
                </p>
                <div className="e5b2f1050a" data-figma="I2017:38542;2025:43825">
                  <div className="ebbf7ed3a2">
                    <p className="e563a41b2c">Lincoyán</p>
                  </div>
                </div>
                <div className="ec8f57419d" data-figma="I2017:38542;2025:43826">
                  <div className="ebbf7ed3a2">
                    <p className="ea9bc515d7">Rengo</p>
                  </div>
                </div>
                <div className="ee22aefb96" data-figma="I2017:38542;2025:43827">
                  <div className="ebbf7ed3a2">
                    <p className="ea9bc515d7">Angol</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="e8ff62730a"
            data-figma="I2017:38542;2025:43828"
            data-name="Location radius"
          >
            <img alt="" className="e0b91ac6d0" src={imgLocationRadius} />
          </div>
          <div
            className="e640058a63"
            data-figma="I2017:38542;2025:43829"
            data-name="Store / Lincoyán 877"
          >
            <img alt="" className="e0b91ac6d0" src={imgLincoyanStore} />
          </div>
          <div className="e7c77e2af8" data-figma="I2017:38542;2025:43830">
            <div className="e87619eb5d">
              <div className="ebe4b19951" data-name="CONCE.OUTLET">
                <p className="ed2f181f68" data-figma="I2017:38542;2025:43831">
                  CONCE.OUTLET
                </p>
              </div>
            </div>
          </div>
          <div
            data-press="paper"
            data-size="compact"
            className="ec1554b12c"
            data-figma="I2017:38542;2025:43832"
            data-name="Store / V2 / Collection / Open map"
          >
            <p className="e347db2ec8" data-figma="I2017:38542;2025:43833">
              <Copy message="openMap" />
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}
