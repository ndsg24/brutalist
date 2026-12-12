import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { BrandRail, RackInstructions } from '../brand-carousel';
import { PanoramicSource, rackSource } from '../panoramic-images';
import { BrandRangeButton, BrandTag } from '../brand-tag';

const imgClothingRack = '/design/clothing-rack-8676fa57eafd9617.webp';
const imgDieCutPaper = '/design/die-cut-paper-e659da767ab56282.svg';
const imgEyelet = '/design/eyelet-494066fd69e2bcf0.svg';
const imgEyelet1 = '/design/eyelet1-618a5fdd689164bc.svg';
const imgEyelet2 = '/design/eyelet2-e0799c3f9df8d815.svg';
const imgInquiry = '/design/inquire-753bf5a754482c1d.svg';
const imgLevis = '/design/levis-41958ed36ba34564.svg';
const imgGroup = '/design/group-4bcc529fdaeceaaa.svg';
const imgNewBalance = '/design/new-balance-7fd095c63740a39c.svg';
const imgGroup1 = '/design/group1-11bade62226f9072.svg';
const imgGroup2 = '/design/group2-8bd112dda5b9a592.svg';
const imgCatalogLink = '/design/go-to-catalog-6693454d232bd17e.svg';

function DesktopClothingRack({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div className={className || 'ee1280445a'} data-figma="130:31336" data-name="Rack / Desktop">
      <div className="e9f8ea4b35" data-figma="130:31337" data-name="Rack / garments">
        <picture>
          <PanoramicSource {...rackSource} />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgClothingRack}
          />
        </picture>
      </div>
      <div className="e9f8ea4b35" data-figma="130:31338" data-name="Reading contrast" />
      <div className="edcd28dbcc" data-figma="130:31339" data-name="Rack base" />
      <div className="ec4e1d4256" data-figma="130:31340" data-name="Headline">
        <p className="e1abce6901" data-figma="130:31341">
          {translate('chooseYour')}
        </p>
        <p className="e58533de99" data-figma="130:31342">
          {translate('brandHeadline')}
        </p>
      </div>
      <p className="ea6ad7529a" data-figma="130:31343">
        <RackInstructions />
      </p>
      <BrandRail>
        <div className="e28d4617b2" data-figma="130:31344" data-name="Strings">
          <div className="eadc43379e" data-figma="130:31345">
            <div className="ecb80004ec">
              <div className="e279fe5901" data-name="String" />
            </div>
          </div>
          <div className="e19337af58" data-figma="130:31346">
            <div className="e974b08736">
              <div className="e0fdb59a3e" data-name="String" />
            </div>
          </div>
          <div className="e9a34d9932" data-figma="130:31347">
            <div className="e3bafd9112">
              <div className="eb18584f81" data-name="String" />
            </div>
          </div>
          <div className="e6133c2b19" data-figma="130:31348">
            <div className="eea635d4e4">
              <div className="e675535cd3" data-name="String" />
            </div>
          </div>
          <div className="ed05dfb013" data-figma="130:31349">
            <div className="e5b0df3683">
              <div className="efe8b1a9e2" data-name="String" />
            </div>
          </div>
          <div className="eabc6fc5f6" data-figma="130:31350">
            <div className="e467c0c667">
              <div className="ef29db62fd" data-name="String" />
            </div>
          </div>
          <div className="ea93bfffbf" data-figma="130:31351">
            <div className="e9f16f50f5">
              <div className="edb6c2db91" data-name="String" />
            </div>
          </div>
          <div className="e549c7713a" data-figma="130:31352">
            <div className="e9d9985cbf">
              <div className="eb33ad0419" data-name="String" />
            </div>
          </div>
        </div>
        <DesktopBrandLabels />
      </BrandRail>
      <div className="e89548165d" data-figma="130:31353" data-name="Browse all 16 brands">
        <BrandRangeButton
          rangeIndex={0}
          className="ef6e61c3a6"
          data-figma="130:31582"
          data-name="View tags 01–04"
          aria-label="01–04"
          type="button"
          data-action="tag-range-01–04"
        >
          <div className="e04ff87c39" data-figma="130:31583" data-name="Range">
            <p className="e3fc0bd80e" data-figma="130:31584">
              01–04
            </p>
          </div>
          <div className="eace41f5ed" data-figma="130:31585" data-name="Base" />
          <div className="e62fc71ea3" data-figma="130:31586" data-name="Selected range">
            <div className="e3d1d934f8" data-figma="130:31587" data-name="Selected range" />
          </div>
        </BrandRangeButton>
        <BrandRangeButton
          rangeIndex={1}
          className="ef6e61c3a6"
          data-figma="130:31824"
          data-name="View tags 05–08"
          aria-label="05–08"
          type="button"
          data-action="tag-range-05–08"
        >
          <div className="e04ff87c39" data-figma="130:31825" data-name="Range">
            <p className="e3fc0bd80e" data-figma="130:31826">
              05–08
            </p>
          </div>
          <div className="eace41f5ed" data-figma="130:31827" data-name="Base" />
        </BrandRangeButton>
        <BrandRangeButton
          rangeIndex={2}
          className="ef6e61c3a6"
          data-figma="130:32054"
          data-name="View tags 09–12"
          aria-label="09–12"
          type="button"
          data-action="tag-range-09–12"
        >
          <div className="e04ff87c39" data-figma="130:32055" data-name="Range">
            <p className="e3fc0bd80e" data-figma="130:32056">
              09–12
            </p>
          </div>
          <div className="eace41f5ed" data-figma="130:32057" data-name="Base" />
        </BrandRangeButton>
        <BrandRangeButton
          rangeIndex={3}
          className="ef6e61c3a6"
          data-figma="130:32285"
          data-name="View tags 13–16"
          aria-label="13–16"
          type="button"
          data-action="tag-range-13–16"
        >
          <div className="e04ff87c39" data-figma="130:32286" data-name="Range">
            <p className="e3fc0bd80e" data-figma="130:32287">
              13–16
            </p>
          </div>
          <div className="eace41f5ed" data-figma="130:32288" data-name="Base" />
        </BrandRangeButton>
      </div>
    </div>
  );
}

export default function DesktopBrandRack() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e6c4c293f6" data-figma="33:762" data-name="Brands / 16 in rotation">
      <DesktopClothingRack className="e3752b2c58" />
      <Link
        data-press="paper"
        className="ea7f949f7b"
        data-figma="124:24050"
        data-name="Store / View catalog"
        aria-label={translate('viewCatalog')}
        href={publicLinks.routes.catalog}
      >
        <p className="e665cd46a4" data-figma="124:24051">
          {translate('viewCatalog')}
        </p>
        <div className="e4f0fa92d5" data-figma="130:36466" data-name="Go to catalog">
          <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgCatalogLink} />
        </div>
      </Link>
    </div>
  );
}

export function DesktopBrandLabels() {
  return (
    <div className="e9f8ea4b35" data-figma="130:31354" data-name="Tags / 01–04">
      <div className="e81fc0e5b5" data-figma="130:31355">
        <div className="e410156db7">
          <BrandTag className="e9b3f33e17" slot={0}>
            <div className="e31e99a05a" data-figma="130:31356" data-name="Card stock">
              <div
                className="e31e99a05a"
                data-figma="I130:31356;130:31289"
                data-name="Die-cut paper"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgDieCutPaper}
                />
              </div>
              <div className="e1c47d2e27" data-figma="I130:31356;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e12aeeed8a" data-figma="I130:31356;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e14c3d7c6e" data-figma="I130:31356;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e6317860b4" data-figma="I130:31356;130:31332">
                CONCE OUTLET
              </p>
              <div className="e3f1734e85" data-figma="I130:31356;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="e0437c7039" data-figma="130:31404" data-name="Levi’s">
              <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgLevis} />
            </div>
            <p className="ef450b1dbe" data-figma="130:31406">
              01/16
            </p>
            <div className="e459bddab7" data-figma="130:31407">
              <div className="e128c4f2c9">
                <div className="e0b1c97a6b" data-name="String" />
              </div>
            </div>
            <div className="e443b16fd0" data-figma="130:31408">
              <div className="ee91abe7e5">
                <div className="ee29aa9f9e" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
      <div className="e55ecaf2a4" data-figma="130:31410">
        <div className="e3ebb374ca">
          <BrandTag className="e9b3f33e17" slot={1}>
            <div className="e31e99a05a" data-figma="130:31411" data-name="Card stock">
              <div
                className="e31e99a05a"
                data-figma="I130:31411;130:31289"
                data-name="Die-cut paper"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgDieCutPaper}
                />
              </div>
              <div className="e1c47d2e27" data-figma="I130:31411;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e12aeeed8a" data-figma="I130:31411;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e14c3d7c6e" data-figma="I130:31411;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e6317860b4" data-figma="I130:31411;130:31332">
                CONCE OUTLET
              </p>
              <div className="e3f1734e85" data-figma="I130:31411;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="e4689e5c51" data-figma="130:31459" data-name="Vans">
              <div className="ead03ba8ac" data-figma="I130:31459;46:1815" data-name="Group">
                <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgGroup} />
              </div>
            </div>
            <p className="eb32151a69" data-figma="130:31464">
              02/16
            </p>
            <div className="e459bddab7" data-figma="130:31465">
              <div className="e128c4f2c9">
                <div className="e0b1c97a6b" data-name="String" />
              </div>
            </div>
            <div className="e443b16fd0" data-figma="130:31466">
              <div className="ee91abe7e5">
                <div className="ee29aa9f9e" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
      <div className="ee37acb0de" data-figma="130:31468">
        <div className="e52586abeb">
          <BrandTag className="e9b3f33e17" slot={2}>
            <div className="e31e99a05a" data-figma="130:31469" data-name="Card stock">
              <div
                className="e31e99a05a"
                data-figma="I130:31469;130:31289"
                data-name="Die-cut paper"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgDieCutPaper}
                />
              </div>
              <div className="e1c47d2e27" data-figma="I130:31469;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e12aeeed8a" data-figma="I130:31469;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e14c3d7c6e" data-figma="I130:31469;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e6317860b4" data-figma="I130:31469;130:31332">
                CONCE OUTLET
              </p>
              <div className="e3f1734e85" data-figma="I130:31469;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="e1889bf45f" data-figma="130:31517" data-name="New Balance">
              <img
                loading="lazy"
                decoding="async"
                alt=""
                className="e0b91ac6d0"
                src={imgNewBalance}
              />
            </div>
            <p className="ef450b1dbe" data-figma="130:31519">
              03/16
            </p>
            <div className="e459bddab7" data-figma="130:31520">
              <div className="e128c4f2c9">
                <div className="e0b1c97a6b" data-name="String" />
              </div>
            </div>
            <div className="e443b16fd0" data-figma="130:31521">
              <div className="ee91abe7e5">
                <div className="ee29aa9f9e" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
      <div className="e4271044af" data-figma="130:31523">
        <div className="e0a1ec62c7">
          <BrandTag className="e9b3f33e17" slot={3}>
            <div className="e31e99a05a" data-figma="130:31524" data-name="Card stock">
              <div
                className="e31e99a05a"
                data-figma="I130:31524;130:31289"
                data-name="Die-cut paper"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgDieCutPaper}
                />
              </div>
              <div className="e1c47d2e27" data-figma="I130:31524;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e12aeeed8a" data-figma="I130:31524;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e14c3d7c6e" data-figma="I130:31524;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e6317860b4" data-figma="I130:31524;130:31332">
                CONCE OUTLET
              </p>
              <div className="e3f1734e85" data-figma="I130:31524;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="ecacd5a623" data-figma="130:31572" data-name="Lacoste">
              <div
                className="ea10836c31"
                data-figma="I130:31572;46:1844"
                data-name="Clip path group"
              >
                <div
                  className="ee4ad05df7"
                  data-figma="I130:31572;46:1840"
                  style={{ maskImage: `url("${imgGroup1}")` }}
                  data-name="Group"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    alt=""
                    className="e0b91ac6d0"
                    src={imgGroup2}
                  />
                </div>
              </div>
            </div>
            <p className="eb32151a69" data-figma="130:31578">
              04/16
            </p>
            <div className="e459bddab7" data-figma="130:31579">
              <div className="e128c4f2c9">
                <div className="e7f0bbb512" data-name="String" />
              </div>
            </div>
            <div className="e443b16fd0" data-figma="130:31580">
              <div className="ee91abe7e5">
                <div className="e1c1e498ea" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
    </div>
  );
}
