import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { BrandRail, RackInstructions } from '../brand-carousel';
import { BrandRangeButton } from '../brand-tag';
import { PanoramicSource, rackSource } from '../panoramic-images';
import { DesktopBrandLabels } from './DesktopBrandRack';

const imgClothingRack = '/design/clothing-rack-8676fa57eafd9617.webp';
const imgCatalogLink = '/design/go-to-catalog-6693454d232bd17e.svg';

export default function DesktopDarkBrandRack() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e6c4c293f6" data-figma="39:5496" data-name="Brands / 16 in rotation">
      <div className="e3752b2c58" data-figma="130:36737" data-name="Rack / 16 brands">
        <div className="e9f8ea4b35" data-figma="I130:36737;130:31337" data-name="Rack / garments">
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
        <div
          className="e9f8ea4b35"
          data-figma="I130:36737;130:31338"
          data-name="Reading contrast"
        />
        <div className="edcd28dbcc" data-figma="I130:36737;130:31339" data-name="Rack base" />
        <div className="ec4e1d4256" data-figma="I130:36737;130:31340" data-name="Headline">
          <p className="e1abce6901" data-figma="I130:36737;130:31341">
            {translate('chooseYour')}
          </p>
          <p className="e58533de99" data-figma="I130:36737;130:31342">
            {translate('brandHeadline')}
          </p>
        </div>
        <p className="ea6ad7529a" data-figma="I130:36737;130:31343">
          <RackInstructions />
        </p>
        <BrandRail>
          <div className="e28d4617b2" data-figma="I130:36737;130:31344" data-name="Strings">
            <div className="eadc43379e" data-figma="I130:36737;130:31345">
              <div className="ecb80004ec">
                <div className="e279fe5901" data-name="String" />
              </div>
            </div>
            <div className="e19337af58" data-figma="I130:36737;130:31346">
              <div className="e974b08736">
                <div className="e0fdb59a3e" data-name="String" />
              </div>
            </div>
            <div className="e9a34d9932" data-figma="I130:36737;130:31347">
              <div className="e3bafd9112">
                <div className="eb18584f81" data-name="String" />
              </div>
            </div>
            <div className="e6133c2b19" data-figma="I130:36737;130:31348">
              <div className="eea635d4e4">
                <div className="e675535cd3" data-name="String" />
              </div>
            </div>
            <div className="ed05dfb013" data-figma="I130:36737;130:31349">
              <div className="e5b0df3683">
                <div className="efe8b1a9e2" data-name="String" />
              </div>
            </div>
            <div className="eabc6fc5f6" data-figma="I130:36737;130:31350">
              <div className="e467c0c667">
                <div className="ef29db62fd" data-name="String" />
              </div>
            </div>
            <div className="ea93bfffbf" data-figma="I130:36737;130:31351">
              <div className="e9f16f50f5">
                <div className="edb6c2db91" data-name="String" />
              </div>
            </div>
            <div className="e549c7713a" data-figma="I130:36737;130:31352">
              <div className="e9d9985cbf">
                <div className="eb33ad0419" data-name="String" />
              </div>
            </div>
          </div>
          <DesktopBrandLabels />
        </BrandRail>
        <div
          className="e89548165d"
          data-figma="I130:36737;130:31353"
          data-name="Browse all 16 brands"
        >
          <BrandRangeButton
            rangeIndex={0}
            className="ef6e61c3a6"
            data-figma="I130:36737;130:31582"
            data-name="View tags 01–04"
            aria-label="01–04"
            type="button"
            data-action="tag-range-01–04"
          >
            <div className="e04ff87c39" data-figma="I130:36737;130:31583" data-name="Range">
              <p className="e3fc0bd80e" data-figma="I130:36737;130:31584">
                01–04
              </p>
            </div>
            <div className="eace41f5ed" data-figma="I130:36737;130:31585" data-name="Base" />
            <div
              className="e62fc71ea3"
              data-figma="I130:36737;130:31586"
              data-name="Selected range"
            >
              <div
                className="e3d1d934f8"
                data-figma="I130:36737;130:31587"
                data-name="Selected range"
              />
            </div>
          </BrandRangeButton>
          <BrandRangeButton
            rangeIndex={1}
            className="ef6e61c3a6"
            data-figma="I130:36737;130:31824"
            data-name="View tags 05–08"
            aria-label="05–08"
            type="button"
            data-action="tag-range-05–08"
          >
            <div className="e04ff87c39" data-figma="I130:36737;130:31825" data-name="Range">
              <p className="e3fc0bd80e" data-figma="I130:36737;130:31826">
                05–08
              </p>
            </div>
            <div className="eace41f5ed" data-figma="I130:36737;130:31827" data-name="Base" />
          </BrandRangeButton>
          <BrandRangeButton
            rangeIndex={2}
            className="ef6e61c3a6"
            data-figma="I130:36737;130:32054"
            data-name="View tags 09–12"
            aria-label="09–12"
            type="button"
            data-action="tag-range-09–12"
          >
            <div className="e04ff87c39" data-figma="I130:36737;130:32055" data-name="Range">
              <p className="e3fc0bd80e" data-figma="I130:36737;130:32056">
                09–12
              </p>
            </div>
            <div className="eace41f5ed" data-figma="I130:36737;130:32057" data-name="Base" />
          </BrandRangeButton>
          <BrandRangeButton
            rangeIndex={3}
            className="ef6e61c3a6"
            data-figma="I130:36737;130:32285"
            data-name="View tags 13–16"
            aria-label="13–16"
            type="button"
            data-action="tag-range-13–16"
          >
            <div className="e04ff87c39" data-figma="I130:36737;130:32286" data-name="Range">
              <p className="e3fc0bd80e" data-figma="I130:36737;130:32287">
                13–16
              </p>
            </div>
            <div className="eace41f5ed" data-figma="I130:36737;130:32288" data-name="Base" />
          </BrandRangeButton>
        </div>
      </div>
      <Link
        data-press="paper"
        className="ea7f949f7b"
        data-figma="124:24056"
        data-name="Store / View catalog"
        aria-label={translate('viewCatalog')}
        href={publicLinks.routes.catalog}
      >
        <p className="e665cd46a4" data-figma="124:24057">
          {translate('viewCatalog')}
        </p>
        <div className="e4f0fa92d5" data-figma="130:37003" data-name="Go to catalog">
          <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgCatalogLink} />
        </div>
      </Link>
    </div>
  );
}
