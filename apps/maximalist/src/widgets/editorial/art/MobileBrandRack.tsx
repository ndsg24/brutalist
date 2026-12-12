import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { BrandRail, RackInstructions } from '../brand-carousel';
import { BrandTag, BrandRangeButton } from '../brand-tag';

const imgClothingRack = '/design/clothing-rack-8676fa57eafd9617-mobile.webp';
const imgDieCutPaper = '/design/die-cut-paper-3d2863740faec65e.svg';
const imgEyelet = '/design/eyelet-695bb1956c49dbd7.svg';
const imgEyelet1 = '/design/eyelet1-dbf9a2c8424d9713.svg';
const imgEyelet2 = '/design/eyelet2-7b13068d16cfb366.svg';
const imgInquiry = '/design/inquire-9c8e7dba5b07428a.svg';
const imgLevis = '/design/levis-26c1fb416de0a575.svg';
const imgGroup = '/design/group-0ca47a0bf557bc70.svg';
const imgNewBalance = '/design/new-balance-7fa66d7f5716e38f.svg';
const imgGroup1 = '/design/group1-d0e1c9793337badf.svg';
const imgGroup2 = '/design/group2-acfcd53b60c81f8c.svg';
const imgCatalogLink = '/design/go-to-catalog-cdf2b63cac230cad.svg';

function MobileClothingRack({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div className={className || 'e2f27ddff4'} data-figma="130:32292" data-name="Rack / Mobile">
      <div className="e1c6389a46" data-figma="130:32293" data-name="Rack / garments">
        <img loading="lazy" decoding="async" alt="" className="ea179b8695" src={imgClothingRack} />
      </div>
      <div
        className="e1c6389a46"
        data-figma="130:32294"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(9, 9, 10, 0.97) 0%, rgba(9, 9, 10, 0.62) 24%, rgba(9, 9, 10, 0.4) 60%, rgba(9, 9, 10, 0.96) 88%, rgb(9, 9, 10) 100%)',
        }}
        data-name="Reading contrast"
      />
      <div className="e906a755e5" data-figma="130:32295" data-name="Headline">
        <p className="eacf7ba7a0" data-figma="130:32296">
          {translate('chooseYour')}
        </p>
        <p className="e58533de99" data-figma="130:32297">
          {translate('brandHeadline')}
        </p>
      </div>
      <p className="ea0f1f3391" data-figma="130:32298">
        <RackInstructions />
      </p>
      <BrandRail mobile>
        <div className="e173a35628" data-figma="130:32299" data-name="Strings">
          <div className="e0d6192ae0" data-figma="130:32300">
            <div className="edd8871dc8">
              <div className="ea64d8c62f" data-name="String" />
            </div>
          </div>
          <div className="e7c70cee13" data-figma="130:32301">
            <div className="e66b9abdc1">
              <div className="e50ed64588" data-name="String" />
            </div>
          </div>
          <div className="e8871744ab" data-figma="130:32302">
            <div className="e8f066f6e8">
              <div className="ee019637cc" data-name="String" />
            </div>
          </div>
          <div className="ec60f47edf" data-figma="130:32303">
            <div className="e11f41fd94">
              <div className="ea8111556f" data-name="String" />
            </div>
          </div>
          <div className="e064a8bde2" data-figma="130:32304">
            <div className="e4ec2ca613">
              <div className="e32eade3a0" data-name="String" />
            </div>
          </div>
          <div className="e598dcb271" data-figma="130:32305">
            <div className="e6c7eb7b5a">
              <div className="e2b1c43a50" data-name="String" />
            </div>
          </div>
          <div className="e2730da7f2" data-figma="130:32306">
            <div className="e68875fcf6">
              <div className="eb977ce9b0" data-name="String" />
            </div>
          </div>
          <div className="ec1a470136" data-figma="130:32307">
            <div className="e687171141">
              <div className="e26c178522" data-name="String" />
            </div>
          </div>
        </div>
        <MobileBrandLabels />
      </BrandRail>
      <div className="e21ff7c01a" data-figma="130:32308" data-name="Browse all 16 brands">
        <BrandRangeButton
          rangeIndex={0}
          className="e8e70db421"
          data-figma="130:32537"
          data-name="View tags 01–04"
          aria-label="01–04"
          type="button"
          data-action="tag-range-01–04"
        >
          <div className="e0d9a012fe" data-figma="130:32538" data-name="Range">
            <p className="eff77d9ac4" data-figma="130:32539">
              01–04
            </p>
          </div>
          <div className="ec391e801f" data-figma="130:32540" data-name="Base" />
          <div className="e291679a41" data-figma="130:32541" data-name="Selected range">
            <div className="e0e404ecb4" data-figma="130:32542" data-name="Selected range" />
          </div>
        </BrandRangeButton>
        <BrandRangeButton
          rangeIndex={1}
          className="e8e70db421"
          data-figma="130:32779"
          data-name="View tags 05–08"
          aria-label="05–08"
          type="button"
          data-action="tag-range-05–08"
        >
          <div className="e0d9a012fe" data-figma="130:32780" data-name="Range">
            <p className="eff77d9ac4" data-figma="130:32781">
              05–08
            </p>
          </div>
          <div className="ec391e801f" data-figma="130:32782" data-name="Base" />
        </BrandRangeButton>
        <BrandRangeButton
          rangeIndex={2}
          className="e8e70db421"
          data-figma="130:33009"
          data-name="View tags 09–12"
          aria-label="09–12"
          type="button"
          data-action="tag-range-09–12"
        >
          <div className="e0d9a012fe" data-figma="130:33010" data-name="Range">
            <p className="eff77d9ac4" data-figma="130:33011">
              09–12
            </p>
          </div>
          <div className="ec391e801f" data-figma="130:33012" data-name="Base" />
        </BrandRangeButton>
        <BrandRangeButton
          rangeIndex={3}
          className="e8e70db421"
          data-figma="130:33240"
          data-name="View tags 13–16"
          aria-label="13–16"
          type="button"
          data-action="tag-range-13–16"
        >
          <div className="e0d9a012fe" data-figma="130:33241" data-name="Range">
            <p className="eff77d9ac4" data-figma="130:33242">
              13–16
            </p>
          </div>
          <div className="ec391e801f" data-figma="130:33243" data-name="Base" />
        </BrandRangeButton>
      </div>
    </div>
  );
}

export default function MobileBrandRack() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e6c4c293f6" data-figma="33:823" data-name="Brands / 16 in rotation">
      <MobileClothingRack className="e6287703a3" />
      <Link
        data-press="paper"
        className="e73cf12ece"
        data-figma="124:24053"
        data-name="Store / View catalog"
        aria-label={translate('viewCatalog')}
        href={publicLinks.routes.catalog}
      >
        <p className="e98ef81ce1" data-figma="124:24054">
          {translate('viewCatalog')}
        </p>
        <div className="edc24a44dd" data-figma="130:36734" data-name="Go to catalog">
          <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgCatalogLink} />
        </div>
      </Link>
    </div>
  );
}

export function MobileBrandLabels() {
  return (
    <div className="e1c6389a46" data-figma="130:32309" data-name="Tags / 01–04">
      <div className="e708f51339" data-figma="130:32310">
        <div className="ea32608513">
          <BrandTag className="eb1371d921" slot={0}>
            <div className="e3a1b44561" data-figma="130:32311" data-name="Card stock">
              <div
                className="e3a1b44561"
                data-figma="I130:32311;130:31289"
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
              <div className="e354f5ea7e" data-figma="I130:32311;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e7bd006a77" data-figma="I130:32311;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e2036c4216" data-figma="I130:32311;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e599899742" data-figma="I130:32311;130:31332">
                CONCE OUTLET
              </p>
              <div className="ee37447787" data-figma="I130:32311;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="ed76d36821" data-figma="130:32359" data-name="Levi’s">
              <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgLevis} />
            </div>
            <p className="ec227eecf6" data-figma="130:32361">
              01/16
            </p>
            <div className="e4ec65009a" data-figma="130:32362">
              <div className="e128c4f2c9">
                <div className="e5d938c70c" data-name="String" />
              </div>
            </div>
            <div className="eecce5ebe8" data-figma="130:32363">
              <div className="ee91abe7e5">
                <div className="e83ecae203" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
      <div className="eaff3ac7f6" data-figma="130:32365">
        <div className="e3ebb374ca">
          <BrandTag className="eb1371d921" slot={1}>
            <div className="e3a1b44561" data-figma="130:32366" data-name="Card stock">
              <div
                className="e3a1b44561"
                data-figma="I130:32366;130:31289"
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
              <div className="e354f5ea7e" data-figma="I130:32366;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e7bd006a77" data-figma="I130:32366;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e2036c4216" data-figma="I130:32366;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e599899742" data-figma="I130:32366;130:31332">
                CONCE OUTLET
              </p>
              <div className="ee37447787" data-figma="I130:32366;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="ec163b69c8" data-figma="130:32414" data-name="Vans">
              <div className="ead03ba8ac" data-figma="I130:32414;46:1815" data-name="Group">
                <img loading="lazy" decoding="async" alt="" className="e0b91ac6d0" src={imgGroup} />
              </div>
            </div>
            <p className="ec227eecf6" data-figma="130:32419">
              02/16
            </p>
            <div className="e4ec65009a" data-figma="130:32420">
              <div className="e128c4f2c9">
                <div className="e5d938c70c" data-name="String" />
              </div>
            </div>
            <div className="eecce5ebe8" data-figma="130:32421">
              <div className="ee91abe7e5">
                <div className="e83ecae203" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
      <div className="e2a784ffbf" data-figma="130:32423">
        <div className="e3ebb374ca">
          <BrandTag className="eb1371d921" slot={2}>
            <div className="e3a1b44561" data-figma="130:32424" data-name="Card stock">
              <div
                className="e3a1b44561"
                data-figma="I130:32424;130:31289"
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
              <div className="e354f5ea7e" data-figma="I130:32424;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e7bd006a77" data-figma="I130:32424;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e2036c4216" data-figma="I130:32424;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e599899742" data-figma="I130:32424;130:31332">
                CONCE OUTLET
              </p>
              <div className="ee37447787" data-figma="I130:32424;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="e0cd0a66c2" data-figma="130:32472" data-name="New Balance">
              <img
                loading="lazy"
                decoding="async"
                alt=""
                className="e0b91ac6d0"
                src={imgNewBalance}
              />
            </div>
            <p className="ec227eecf6" data-figma="130:32474">
              03/16
            </p>
            <div className="e4ec65009a" data-figma="130:32475">
              <div className="e128c4f2c9">
                <div className="e5d938c70c" data-name="String" />
              </div>
            </div>
            <div className="eecce5ebe8" data-figma="130:32476">
              <div className="ee91abe7e5">
                <div className="e83ecae203" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
      <div className="e33adca15a" data-figma="130:32478">
        <div className="e52586abeb">
          <BrandTag className="eb1371d921" slot={3}>
            <div className="e3a1b44561" data-figma="130:32479" data-name="Card stock">
              <div
                className="e3a1b44561"
                data-figma="I130:32479;130:31289"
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
              <div className="e354f5ea7e" data-figma="I130:32479;130:31329" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet}
                />
              </div>
              <div className="e7bd006a77" data-figma="I130:32479;130:31330" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet1}
                />
              </div>
              <div className="e2036c4216" data-figma="I130:32479;130:31331" data-name="Eyelet">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgEyelet2}
                />
              </div>
              <p className="e599899742" data-figma="I130:32479;130:31332">
                CONCE OUTLET
              </p>
              <div className="ee37447787" data-figma="I130:32479;130:31333" data-name="Inquire">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="e0b91ac6d0"
                  src={imgInquiry}
                />
              </div>
            </div>
            <div className="e1db9955f1" data-figma="130:32527" data-name="Lacoste">
              <div
                className="ea10836c31"
                data-figma="I130:32527;46:1844"
                data-name="Clip path group"
              >
                <div
                  className="e5f7784cf7"
                  data-figma="I130:32527;46:1840"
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
            <p className="ec227eecf6" data-figma="130:32533">
              04/16
            </p>
            <div className="e4ec65009a" data-figma="130:32534">
              <div className="e128c4f2c9">
                <div className="e5d938c70c" data-name="String" />
              </div>
            </div>
            <div className="eecce5ebe8" data-figma="130:32535">
              <div className="ee91abe7e5">
                <div className="e83ecae203" data-name="String" />
              </div>
            </div>
          </BrandTag>
        </div>
      </div>
    </div>
  );
}
