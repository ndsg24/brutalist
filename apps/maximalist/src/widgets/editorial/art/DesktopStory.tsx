import { useTranslation } from 'react-i18next';

import { PanoramicSource } from '../panoramic-images';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgArielRoblesPortrait = '/design/ariel-robles-portrait-7642d36c5dd6bfd2.webp';

function MaximalistStoryDesktop({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'e5f85f9fde'}
      data-figma="2016:36290"
      data-name="Maximalist   ·   Story   /   Desktop"
    >
      <div className="story-portrait">
        <div className="eefdc1fd61" data-figma="2016:36291" data-name="Portrait / Ariel Robles">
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
        <div className="e557afab0a" data-figma="2016:36292">
          <div className="e410156db7">
            <div className="e90c1e3243" data-name="CCP  /  2020">
              <p className="e8546160cf" data-figma="2016:36293">{`CCP  /  2020`}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="story-copy">
        <p className="ec15308314" data-figma="2016:36302">
          <Copy message="storyEyebrow" />
        </p>
        <p className="e90cf64320" data-figma="2016:36303">
          <Copy message="storyTitle" />
        </p>
        <p className="e9a9fcf952" data-figma="2016:36304">
          <Copy message="founder" />
        </p>
        <p className="edc62f6d50" data-figma="2016:36307">
          <Copy message="founderHistory" />
        </p>
        <p className="ecfbd22976" data-figma="2016:36308">
          <Copy message="storeHistory" />
        </p>
        <a
          data-press="primary"
          className="e65e3cfd16"
          data-figma="2016:36309"
          data-name="Site/72 Visit the store"
          aria-label={translate('visitStoreLink')}
          href="#store"
        >
          <p className="e9fd5aae3c" data-figma="2016:36310">
            <Copy message="visitStore" />
          </p>
        </a>
      </div>
    </div>
  );
}

export default function DesktopStory() {
  return (
    <div className="e732c69db5" data-figma="33:787" data-name="Story / Ariel Robles">
      <MaximalistStoryDesktop className="e927dba6d8" />
    </div>
  );
}
