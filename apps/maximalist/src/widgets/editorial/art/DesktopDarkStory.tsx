import { useTranslation } from 'react-i18next';

import { PanoramicSource } from '../panoramic-images';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgArielRoblesPortrait = '/design/ariel-robles-portrait-7642d36c5dd6bfd2.webp';

export default function DesktopDarkStory() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e17db8132b" data-figma="39:5555" data-name="Story / Ariel Robles">
      <div
        className="eceebf1507"
        data-figma="2016:36467"
        data-name="Maximalist   ·   Story   /   Desktop"
      >
        <div className="story-portrait">
          <div
            className="eefdc1fd61"
            data-figma="I2016:36467;2016:36291"
            data-name="Portrait / Ariel Robles"
          >
            <picture>
              <PanoramicSource photo="portrait" sizes="min(39vw, 1340px)" />
              <source media="(min-width:1441px)" srcSet="/design/ariel-robles-original.jpg" />
              <img
                loading="lazy"
                decoding="async"
                alt=""
                className="ea179b8695"
                src={imgArielRoblesPortrait}
              />
            </picture>
          </div>
          <div className="e557afab0a" data-figma="I2016:36467;2016:36292">
            <div className="e410156db7">
              <div className="e90c1e3243" data-name="CCP  /  2020">
                <p className="e8546160cf" data-figma="I2016:36467;2016:36293">{`CCP  /  2020`}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="story-copy">
          <p className="e1b189fe21" data-figma="I2016:36467;2016:36302">
            <Copy message="storyEyebrow" />
          </p>
          <p className="e427080720" data-figma="I2016:36467;2016:36303">
            <Copy message="storyTitle" />
          </p>
          <p className="e336e31760" data-figma="I2016:36467;2016:36304">
            <Copy message="founder" />
          </p>
          <p className="efcaf7f406" data-figma="I2016:36467;2016:36307">
            <Copy message="founderHistory" />
          </p>
          <p className="e767abe0c2" data-figma="I2016:36467;2016:36308">
            <Copy message="storeHistory" />
          </p>
          <a
            data-press="primary"
            className="e65e3cfd16"
            data-figma="I2016:36467;2016:36309"
            data-name="Site/72 Visit the store"
            aria-label={translate('visitStoreLink')}
            href="#store"
          >
            <p className="e1e45f44f9" data-figma="I2016:36467;2016:36310">
              <Copy message="visitStore" />
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
