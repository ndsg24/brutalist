import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgWhatsapp = '/design/whatsapp-0b0c34a1ba03e265.svg';
const imgLocationRadius = '/design/location-radius-0ae901c41e180bb8.svg';
const imgLincoyanStore = '/design/lincoyan877-store-bf4b975c7dd953e4.svg';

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

export default function MobileDarkStore() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e37164d85a" data-figma="39:5685" data-name="Visit / Lincoyán 877">
      <div
        className="e4679b81eb"
        data-figma="2017:38552"
        data-name="Maximalist   ·   Store   /   Mobile"
      >
        <p className="e3fd006fa7" data-figma="I2017:38552;2017:38401">
          <Copy message="pickupLocation" />
        </p>
        <p className="e7f9f65553" data-figma="I2017:38552;2017:38402">
          Lincoyán 877
        </p>
        <div className="ed0aedb54a" data-figma="I2017:38552;2017:38403">
          <p className="e97c7652bf">
            <Copy message="openingHours" />
          </p>
          <p className="efdc0bbca4">
            <Copy message="holidays" />
          </p>
        </div>
        <div className="store-actions">
          <a
            data-press="paper"
            className="e2030b8926"
            href="https://www.google.com/maps/dir/?api=1&destination=Lincoy%C3%A1n%20877%2C%20Concepci%C3%B3n%2C%20Chile"
            data-figma="I2017:38552;2017:38404"
            target="_blank"
            rel="noopener noreferrer"
            data-name="Store / V2 / Collection / Directions"
          >
            <p className="ec40a875e0" data-figma="I2017:38552;2017:38405">
              <Copy message="directions" />
            </p>
          </a>
          <button
            data-press="secondary"
            className="eb039458e7"
            data-figma="I2017:38552;2017:38406"
            data-name="WhatsApp  ↗"
            aria-label="WhatsApp ↗"
            type="button"
            data-action="whatsapp"
          >
            <WhiteWhatsAppMark className="e53e271dd8" />
            <p className="ed7ee4e8a0" data-figma="I2017:38552;2017:38407">{`WhatsApp  ↗`}</p>
          </button>
        </div>
        <button
          className="e9167616f2"
          data-figma="I2017:38552;2017:38410"
          data-name="Open store details"
          aria-label={translate('openStoreDetails')}
          type="button"
          data-action="quick"
        ></button>
        <a
          className="e99e2163ef"
          href="https://www.google.com/maps/search/?api=1&query=Lincoy%C3%A1n%20877%2C%20Concepci%C3%B3n%2C%20Chile"
          data-figma="I2017:38552;2025:43658"
          target="_blank"
          rel="noopener noreferrer"
          data-name="Map / Lincoyán 877 · Maximalist"
        >
          <div className="ea823b67c9" data-figma="I2017:38552;2025:43659">
            <div className="eb7ed8f644">
              <div className="e452eff92b" data-name="Downtown Concepción / Diagram">
                <div
                  className="eed7ceef59"
                  data-figma="I2017:38552;2025:43660"
                  data-name="City block"
                />
                <div
                  className="ef9a254383"
                  data-figma="I2017:38552;2025:43661"
                  data-name="Texture"
                />
                <div
                  className="eaf4a9089a"
                  data-figma="I2017:38552;2025:43662"
                  data-name="Texture"
                />
                <div
                  className="e578456de6"
                  data-figma="I2017:38552;2025:43663"
                  data-name="Texture"
                />
                <div
                  className="e039188176"
                  data-figma="I2017:38552;2025:43664"
                  data-name="City block"
                />
                <div
                  className="e757209b2d"
                  data-figma="I2017:38552;2025:43665"
                  data-name="Texture"
                />
                <div
                  className="e39b043729"
                  data-figma="I2017:38552;2025:43666"
                  data-name="Texture"
                />
                <div
                  className="e2ec995361"
                  data-figma="I2017:38552;2025:43667"
                  data-name="Texture"
                />
                <div
                  className="e6dac9d280"
                  data-figma="I2017:38552;2025:43668"
                  data-name="City block"
                />
                <div
                  className="efa9cd22e0"
                  data-figma="I2017:38552;2025:43669"
                  data-name="Texture"
                />
                <div
                  className="e38924673a"
                  data-figma="I2017:38552;2025:43670"
                  data-name="Texture"
                />
                <div
                  className="e37cd81c3f"
                  data-figma="I2017:38552;2025:43671"
                  data-name="Texture"
                />
                <div
                  className="e9b4cd94d5"
                  data-figma="I2017:38552;2025:43672"
                  data-name="City block"
                />
                <div
                  className="e0cc07540d"
                  data-figma="I2017:38552;2025:43673"
                  data-name="Texture"
                />
                <div
                  className="ee6d092f2a"
                  data-figma="I2017:38552;2025:43674"
                  data-name="Texture"
                />
                <div
                  className="e26753f465"
                  data-figma="I2017:38552;2025:43675"
                  data-name="Texture"
                />
                <div
                  className="ed00a935ef"
                  data-figma="I2017:38552;2025:43676"
                  data-name="City block"
                />
                <div
                  className="e80718b5ea"
                  data-figma="I2017:38552;2025:43677"
                  data-name="Texture"
                />
                <div
                  className="e71f118676"
                  data-figma="I2017:38552;2025:43678"
                  data-name="Texture"
                />
                <div
                  className="ebd731dbcb"
                  data-figma="I2017:38552;2025:43679"
                  data-name="Texture"
                />
                <div
                  className="efb7df2735"
                  data-figma="I2017:38552;2025:43680"
                  data-name="City block"
                />
                <div
                  className="e46e2a5a6f"
                  data-figma="I2017:38552;2025:43681"
                  data-name="Texture"
                />
                <div
                  className="e40a42f8d0"
                  data-figma="I2017:38552;2025:43682"
                  data-name="Texture"
                />
                <div
                  className="eb2cb3fc97"
                  data-figma="I2017:38552;2025:43683"
                  data-name="Texture"
                />
                <div
                  className="e51a9af8e4"
                  data-figma="I2017:38552;2025:43684"
                  data-name="City block"
                />
                <div
                  className="efb8ae29ea"
                  data-figma="I2017:38552;2025:43685"
                  data-name="Texture"
                />
                <div
                  className="ea01bd11a8"
                  data-figma="I2017:38552;2025:43686"
                  data-name="Texture"
                />
                <div
                  className="e7d4c905d8"
                  data-figma="I2017:38552;2025:43687"
                  data-name="Texture"
                />
                <div
                  className="ebae71001d"
                  data-figma="I2017:38552;2025:43688"
                  data-name="City block"
                />
                <div
                  className="e3f38e8670"
                  data-figma="I2017:38552;2025:43689"
                  data-name="Texture"
                />
                <div
                  className="ec2f2fddf8"
                  data-figma="I2017:38552;2025:43690"
                  data-name="Texture"
                />
                <div
                  className="e798b80749"
                  data-figma="I2017:38552;2025:43691"
                  data-name="Texture"
                />
                <div
                  className="e1d68377b4"
                  data-figma="I2017:38552;2025:43692"
                  data-name="City block"
                />
                <div
                  className="e45ba961b6"
                  data-figma="I2017:38552;2025:43693"
                  data-name="Texture"
                />
                <div
                  className="e0a6e13fb5"
                  data-figma="I2017:38552;2025:43694"
                  data-name="Texture"
                />
                <div
                  className="e2f4a4ef81"
                  data-figma="I2017:38552;2025:43695"
                  data-name="Texture"
                />
                <div
                  className="e3a86d6098"
                  data-figma="I2017:38552;2025:43696"
                  data-name="City block"
                />
                <div
                  className="e4ba5e421f"
                  data-figma="I2017:38552;2025:43697"
                  data-name="Texture"
                />
                <div
                  className="e934319f7b"
                  data-figma="I2017:38552;2025:43698"
                  data-name="Texture"
                />
                <div
                  className="e6606b81d5"
                  data-figma="I2017:38552;2025:43699"
                  data-name="Texture"
                />
                <div
                  className="ebde9b623a"
                  data-figma="I2017:38552;2025:43700"
                  data-name="City block"
                />
                <div
                  className="e19c5dded3"
                  data-figma="I2017:38552;2025:43701"
                  data-name="Texture"
                />
                <div
                  className="e7a19df474"
                  data-figma="I2017:38552;2025:43702"
                  data-name="Texture"
                />
                <div
                  className="e049ce7c8e"
                  data-figma="I2017:38552;2025:43703"
                  data-name="Texture"
                />
                <div
                  className="e9ed0f888e"
                  data-figma="I2017:38552;2025:43704"
                  data-name="City block"
                />
                <div
                  className="edfd7fc35e"
                  data-figma="I2017:38552;2025:43705"
                  data-name="Texture"
                />
                <div
                  className="e58a72d557"
                  data-figma="I2017:38552;2025:43706"
                  data-name="Texture"
                />
                <div
                  className="e9d7886df6"
                  data-figma="I2017:38552;2025:43707"
                  data-name="Texture"
                />
                <div
                  className="e94154f6c2"
                  data-figma="I2017:38552;2025:43708"
                  data-name="City block"
                />
                <div
                  className="e750825078"
                  data-figma="I2017:38552;2025:43709"
                  data-name="Texture"
                />
                <div
                  className="e5d25e1a15"
                  data-figma="I2017:38552;2025:43710"
                  data-name="Texture"
                />
                <div
                  className="eed4878a6f"
                  data-figma="I2017:38552;2025:43711"
                  data-name="Texture"
                />
                <div
                  className="ea1382ff4f"
                  data-figma="I2017:38552;2025:43712"
                  data-name="City block"
                />
                <div
                  className="e6e2cc284d"
                  data-figma="I2017:38552;2025:43713"
                  data-name="Texture"
                />
                <div
                  className="ef271162b5"
                  data-figma="I2017:38552;2025:43714"
                  data-name="Texture"
                />
                <div
                  className="e948b910df"
                  data-figma="I2017:38552;2025:43715"
                  data-name="Texture"
                />
                <div
                  className="eaffe2822a"
                  data-figma="I2017:38552;2025:43716"
                  data-name="City block"
                />
                <div
                  className="ef2aae5933"
                  data-figma="I2017:38552;2025:43717"
                  data-name="Texture"
                />
                <div
                  className="ee7e1ed907"
                  data-figma="I2017:38552;2025:43718"
                  data-name="Texture"
                />
                <div
                  className="e555faa8e2"
                  data-figma="I2017:38552;2025:43719"
                  data-name="Texture"
                />
                <div
                  className="e227eed6e4"
                  data-figma="I2017:38552;2025:43720"
                  data-name="City block"
                />
                <div
                  className="e5d9e6d831"
                  data-figma="I2017:38552;2025:43721"
                  data-name="Texture"
                />
                <div
                  className="e9eb6bb9c7"
                  data-figma="I2017:38552;2025:43722"
                  data-name="Texture"
                />
                <div
                  className="e63d0d79ce"
                  data-figma="I2017:38552;2025:43723"
                  data-name="Texture"
                />
                <div
                  className="eec81010f2"
                  data-figma="I2017:38552;2025:43724"
                  data-name="City block"
                />
                <div
                  className="ece1b69b3e"
                  data-figma="I2017:38552;2025:43725"
                  data-name="Texture"
                />
                <div
                  className="ee16c1667b"
                  data-figma="I2017:38552;2025:43726"
                  data-name="Texture"
                />
                <div
                  className="e440fc1d90"
                  data-figma="I2017:38552;2025:43727"
                  data-name="Texture"
                />
                <div
                  className="e6eb14a5ed"
                  data-figma="I2017:38552;2025:43728"
                  data-name="City block"
                />
                <div
                  className="e12b3593e5"
                  data-figma="I2017:38552;2025:43729"
                  data-name="Texture"
                />
                <div
                  className="e3ed53ae77"
                  data-figma="I2017:38552;2025:43730"
                  data-name="Texture"
                />
                <div
                  className="e57cb117e5"
                  data-figma="I2017:38552;2025:43731"
                  data-name="Texture"
                />
                <div
                  className="ec2f9ad1fc"
                  data-figma="I2017:38552;2025:43732"
                  data-name="City block"
                />
                <div
                  className="ec6bb6c78c"
                  data-figma="I2017:38552;2025:43733"
                  data-name="Texture"
                />
                <div
                  className="e41b9d3f98"
                  data-figma="I2017:38552;2025:43734"
                  data-name="Texture"
                />
                <div
                  className="e017adb345"
                  data-figma="I2017:38552;2025:43735"
                  data-name="Texture"
                />
                <div
                  className="efa8424985"
                  data-figma="I2017:38552;2025:43736"
                  data-name="Lincoyán"
                />
                <p className="e075c6c5c8" data-figma="I2017:38552;2025:43737">
                  Las Heras
                </p>
                <p className="ef922b2ec0" data-figma="I2017:38552;2025:43738">
                  Av. Los Carrera
                </p>
                <div className="e05de7d960" data-figma="I2017:38552;2025:43739">
                  <div className="ebbf7ed3a2">
                    <p className="e7bf135f84">Lincoyán</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="e96e249c36"
            data-figma="I2017:38552;2025:43740"
            data-name="Location radius"
          >
            <img alt="" className="e0b91ac6d0" src={imgLocationRadius} />
          </div>
          <div
            className="e45169eb36"
            data-figma="I2017:38552;2025:43741"
            data-name="Store / Lincoyán 877"
          >
            <img alt="" className="e0b91ac6d0" src={imgLincoyanStore} />
          </div>
          <div className="e12d45606f" data-figma="I2017:38552;2025:43742">
            <div className="e87619eb5d">
              <div className="e9e861fd07" data-name="CONCE.OUTLET">
                <p className="e50f7e7497" data-figma="I2017:38552;2025:43743">
                  CONCE.OUTLET
                </p>
              </div>
            </div>
          </div>
          <div
            data-press="paper"
            data-size="compact"
            className="e5e7b02f31"
            data-figma="I2017:38552;2025:43745"
            data-name="Store / V2 / Collection / Open map"
          >
            <p className="e5c1fe5408" data-figma="I2017:38552;2025:43746">
              <Copy message="openMap" />
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}
