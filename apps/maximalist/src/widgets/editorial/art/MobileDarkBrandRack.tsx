import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { BrandRangeButton } from '../brand-tag';
import { BrandRail, RackInstructions } from '../brand-carousel';
import { MobileBrandLabels } from './MobileBrandRack';

const imgClothingRack = '/design/clothing-rack-8676fa57eafd9617-mobile.webp';
const imgCatalogLink = '/design/go-to-catalog-cdf2b63cac230cad.svg';

export default function MobileDarkBrandRack() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e6c4c293f6" data-figma="39:5615" data-name="Brands / 16 in rotation">
      <div className="e6287703a3" data-figma="130:37006" data-name="Rack / 16 brands">
        <div className="e1c6389a46" data-figma="I130:37006;130:32293" data-name="Rack / garments">
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgClothingRack}
          />
        </div>
        <div
          className="e1c6389a46"
          data-figma="I130:37006;130:32294"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(9, 9, 10, 0.97) 0%, rgba(9, 9, 10, 0.62) 24%, rgba(9, 9, 10, 0.4) 60%, rgba(9, 9, 10, 0.96) 88%, rgb(9, 9, 10) 100%)',
          }}
          data-name="Reading contrast"
        />
        <div className="e906a755e5" data-figma="I130:37006;130:32295" data-name="Headline">
          <p className="eacf7ba7a0" data-figma="I130:37006;130:32296">
            {translate('chooseYour')}
          </p>
          <p className="e58533de99" data-figma="I130:37006;130:32297">
            {translate('brandHeadline')}
          </p>
        </div>
        <p className="ea0f1f3391" data-figma="I130:37006;130:32298">
          <RackInstructions />
        </p>
        <BrandRail mobile>
          <div className="e173a35628" data-figma="I130:37006;130:32299" data-name="Strings">
            <div className="e0d6192ae0" data-figma="I130:37006;130:32300">
              <div className="edd8871dc8">
                <div className="ea64d8c62f" data-name="String" />
              </div>
            </div>
            <div className="e7c70cee13" data-figma="I130:37006;130:32301">
              <div className="e66b9abdc1">
                <div className="e50ed64588" data-name="String" />
              </div>
            </div>
            <div className="e8871744ab" data-figma="I130:37006;130:32302">
              <div className="e8f066f6e8">
                <div className="ee019637cc" data-name="String" />
              </div>
            </div>
            <div className="ec60f47edf" data-figma="I130:37006;130:32303">
              <div className="e11f41fd94">
                <div className="ea8111556f" data-name="String" />
              </div>
            </div>
            <div className="e064a8bde2" data-figma="I130:37006;130:32304">
              <div className="e4ec2ca613">
                <div className="e32eade3a0" data-name="String" />
              </div>
            </div>
            <div className="e598dcb271" data-figma="I130:37006;130:32305">
              <div className="e6c7eb7b5a">
                <div className="e2b1c43a50" data-name="String" />
              </div>
            </div>
            <div className="e2730da7f2" data-figma="I130:37006;130:32306">
              <div className="e68875fcf6">
                <div className="eb977ce9b0" data-name="String" />
              </div>
            </div>
            <div className="ec1a470136" data-figma="I130:37006;130:32307">
              <div className="e687171141">
                <div className="e26c178522" data-name="String" />
              </div>
            </div>
          </div>
          <MobileBrandLabels />
        </BrandRail>
        <div
          className="e21ff7c01a"
          data-figma="I130:37006;130:32308"
          data-name="Browse all 16 brands"
        >
          <BrandRangeButton
            rangeIndex={0}
            className="e8e70db421"
            data-figma="I130:37006;130:32537"
            data-name="View tags 01–04"
            aria-label="01–04"
            type="button"
            data-action="tag-range-01–04"
          >
            <div className="e0d9a012fe" data-figma="I130:37006;130:32538" data-name="Range">
              <p className="eff77d9ac4" data-figma="I130:37006;130:32539">
                01–04
              </p>
            </div>
            <div className="ec391e801f" data-figma="I130:37006;130:32540" data-name="Base" />
            <div
              className="e291679a41"
              data-figma="I130:37006;130:32541"
              data-name="Selected range"
            >
              <div
                className="e0e404ecb4"
                data-figma="I130:37006;130:32542"
                data-name="Selected range"
              />
            </div>
          </BrandRangeButton>
          <BrandRangeButton
            rangeIndex={1}
            className="e8e70db421"
            data-figma="I130:37006;130:32779"
            data-name="View tags 05–08"
            aria-label="05–08"
            type="button"
            data-action="tag-range-05–08"
          >
            <div className="e0d9a012fe" data-figma="I130:37006;130:32780" data-name="Range">
              <p className="eff77d9ac4" data-figma="I130:37006;130:32781">
                05–08
              </p>
            </div>
            <div className="ec391e801f" data-figma="I130:37006;130:32782" data-name="Base" />
          </BrandRangeButton>
          <BrandRangeButton
            rangeIndex={2}
            className="e8e70db421"
            data-figma="I130:37006;130:33009"
            data-name="View tags 09–12"
            aria-label="09–12"
            type="button"
            data-action="tag-range-09–12"
          >
            <div className="e0d9a012fe" data-figma="I130:37006;130:33010" data-name="Range">
              <p className="eff77d9ac4" data-figma="I130:37006;130:33011">
                09–12
              </p>
            </div>
            <div className="ec391e801f" data-figma="I130:37006;130:33012" data-name="Base" />
          </BrandRangeButton>
          <BrandRangeButton
            rangeIndex={3}
            className="e8e70db421"
            data-figma="I130:37006;130:33240"
            data-name="View tags 13–16"
            aria-label="13–16"
            type="button"
            data-action="tag-range-13–16"
          >
            <div className="e0d9a012fe" data-figma="I130:37006;130:33241" data-name="Range">
              <p className="eff77d9ac4" data-figma="I130:37006;130:33242">
                13–16
              </p>
            </div>
            <div className="ec391e801f" data-figma="I130:37006;130:33243" data-name="Base" />
          </BrandRangeButton>
        </div>
      </div>
      <Link
        data-press="paper"
        className="e73cf12ece"
        data-figma="124:24059"
        data-name="Store / View catalog"
        aria-label={translate('viewCatalog')}
        href={publicLinks.routes.catalog}
      >
        <p className="e98ef81ce1" data-figma="124:24060">
          {translate('viewCatalog')}
        </p>
        <div className="edc24a44dd" data-figma="130:37271" data-name="Go to catalog">
          <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgCatalogLink} />
        </div>
      </Link>
    </div>
  );
}
