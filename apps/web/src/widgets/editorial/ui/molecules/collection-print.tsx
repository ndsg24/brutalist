import { useTranslation } from 'react-i18next';

import { PanoramicSource, emptyImage, type PanoramicPhoto } from '../../panoramic-images';

interface Props {
  photo: PanoramicPhoto;
  group: string;
  name: string;
  index: number;
}

export function CollectionPrint({ photo, group, name, index }: Props) {
  const { t } = useTranslation('campaign');

  return (
    <button
      data-press="print"
      className="collection-print"
      type="button"

      data-action={'sizes:' + group}
      aria-label={t('sizes') + ' · ' + name}
    >
      <picture className="collection-image">
        <PanoramicSource photo={photo} sizes="min(14vw, 214px)" />
        <img src={emptyImage} alt="" decoding="async" />
      </picture>
      <span className="collection-number" aria-hidden="true">
        0{index + 1}　/　03
      </span>
      <span className="collection-name">{name}</span>
      <span className="collection-sizes" aria-hidden="true">
        <span>{t('sizes')}</span>
        <span>{t('shortSizes')}</span> ↗
      </span>
    </button>
  );
}
