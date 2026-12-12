import { useTranslation } from 'react-i18next';

import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgArielRoblesPortrait = '/design/ariel-robles-portrait-7642d36c5dd6bfd2-mobile.webp';

function MaximalistStoryMobile({ className }: { className?: string }) {
  const { t: translate } = useTranslation('common');

  return (
    <div
      className={className || 'e3f18a4546'}
      data-figma="2016:36312"
      data-name="Maximalist   ·   Story   /   Mobile"
    >
      <div className="e107cbd9b8" data-figma="2016:36313" data-name="Portrait / Ariel Robles">
        <img
          loading="lazy"
          decoding="async"
          alt=""
          className="ea179b8695"
          src={imgArielRoblesPortrait}
        />
      </div>
      <div className="e297980ac2" data-figma="2016:36314">
        <div className="e410156db7">
          <div className="efa11f0f18" data-name="CCP  /  2020">
            <p className="e0362c8add" data-figma="2016:36315">{`CCP  /  2020`}</p>
          </div>
        </div>
      </div>
      <p className="e3ebf166cb" data-figma="2016:36316">
        <Copy message="storyEyebrow" />
      </p>
      <p className="e5e8fc2586" data-figma="2016:36317">
        <Copy message="storyTitle" />
      </p>
      <p className="e129c80d86" data-figma="2016:36318">
        <Copy message="founder" />
      </p>
      <p className="e2bf73f0b3" data-figma="2016:36319">
        <Copy message="founderHistory" />
      </p>
      <p className="e9ba6d527c" data-figma="2016:36320">
        <Copy message="storeHistory" />
      </p>
      <a
        data-press="primary"
        className="ef58f856ef"
        data-figma="2016:36321"
        data-name="Site/72 Visit the store"
        aria-label={translate('visitStoreLink')}
        href="#store"
      >
        <p className="ea58ec3c60" data-figma="2016:36322">
          <Copy message="visitStore" />
        </p>
      </a>
    </div>
  );
}

export default function MobileStory() {
  return (
    <div className="e732c69db5" data-figma="33:852" data-name="Story / Ariel Robles">
      <MaximalistStoryMobile className="e2f17909ad" />
    </div>
  );
}
