import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Dialog } from '@conce/storefront/shared/ui/dialog';
import { reelIds } from './reel-ids';
import './community-reels.css';

export function CommunityReelPlayer({ id, onClose }: { id: string; onClose(): void }) {
  const { t } = useTranslation('reels');
  const index = reelIds.findIndex((reel) => reel === id);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'delayed'>('loading');
  useEffect(() => {
    if (status !== 'loading') {
      return;
    }

    const timer = setTimeout(() => setStatus('delayed'), 12000);

    return () => clearTimeout(timer);
  }, [status, attempt]);

  if (index < 0) {
    return null;
  }

  const title = `${t('reel')} ${index + 1} ${t('of')} ${reelIds.length} · @conce.outlet`;

  return (
    <Dialog label={title} onClose={onClose}>
      <div className="community-player">
        <header>
          <h2>{title}</h2>
          <button type="button" onClick={onClose}>
            {t('close')} <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="community-player-body">
          <iframe
            key={attempt}
            title={title}
            src={`https://www.instagram.com/reel/${reelIds[index]}/embed/`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setStatus('ready')}
            onError={() => setStatus('delayed')}
          />
          {status !== 'ready' && (
            <div className="community-player-status">
              <p role="status">{status === 'loading' ? t('loading') : t('unavailable')}</p>
              {status === 'delayed' && (
                <button
                  className="primary"
                  type="button"
                  onClick={() => {
                    setStatus('loading');
                    setAttempt((value) => value + 1);
                  }}
                >
                  {t('retry')}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
