import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgArielRoblesPortrait = '/design/ariel-robles-portrait-7642d36c5dd6bfd2-mobile.webp';

export default function MobileDarkStory() {
  const { t: translate } = useTranslation('common');

  return (
    <div className="e17db8132b" data-figma="39:5678" data-name="Story / Ariel Robles">
      <div
        className="e7198ae6f3"
        data-figma="2016:36478"
        data-name="Maximalist   ·   Story   /   Mobile"
      >
        <div
          className="e107cbd9b8"
          data-figma="I2016:36478;2016:36313"
          data-name="Portrait / Ariel Robles"
        >
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgArielRoblesPortrait}
          />
        </div>
        <div className="e297980ac2" data-figma="I2016:36478;2016:36314">
          <div className="e410156db7">
            <div className="efa11f0f18" data-name="CCP  /  2020">
              <p className="e0362c8add" data-figma="I2016:36478;2016:36315">{`CCP  /  2020`}</p>
            </div>
          </div>
        </div>
        <p className="ecb5aaf6c6" data-figma="I2016:36478;2016:36316">
          <Copy message="storyEyebrow" />
        </p>
        <p className="e8db20ed57" data-figma="I2016:36478;2016:36317">
          <Copy message="storyTitle" />
        </p>
        <p className="ed8c0e5ade" data-figma="I2016:36478;2016:36318">
          <Copy message="founder" />
        </p>
        <p className="e29441785c" data-figma="I2016:36478;2016:36319">
          <Copy message="founderHistory" />
        </p>
        <p className="e52cb6988e" data-figma="I2016:36478;2016:36320">
          <Copy message="storeHistory" />
        </p>
        <a
          data-press="primary"
          className="ef58f856ef"
          data-figma="I2016:36478;2016:36321"
          data-name="Site/72 Visit the store"
          aria-label={translate('visitStoreLink')}
          href="#store"
        >
          <p className="e621a52360" data-figma="I2016:36478;2016:36322">
            <Copy message="visitStore" />
          </p>
        </a>
      </div>
    </div>
  );
}
