import type { ComponentPropsWithoutRef } from 'react';
import { useTranslation } from 'react-i18next';

import { reelIds, type ReelId } from '@conce/storefront/widgets/editorial/reel-ids';

export function ReelPoster({
  reel,
  ...props
}: ComponentPropsWithoutRef<'button'> & { reel: ReelId }) {
  const { t } = useTranslation('reels');

  return (
    <button
      {...props}
      type="button"
      data-action={`reel:${reel}`}
      aria-haspopup="dialog"
      aria-label={`${t('play')} ${reelIds.indexOf(reel) + 1} ${t('of')} ${reelIds.length} · @conce.outlet`}
    />
  );
}
