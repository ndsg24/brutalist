'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import publicLinks from '@/shared/locales/public-links.json';
import { useSelection } from '@/features/checkout';

export function StoreBar({ step = 0 }: { step?: number }) {
  const { t: translate } = useTranslation('common');

  const { cart } = useSelection();

  return (
    <header className="store-bar">
      <Link
        data-press="text"
        href={
          ['/', publicLinks.routes.catalog, publicLinks.routes.cart, publicLinks.routes.delivery][
            step
          ]
        }
        className="store-back"
      >
        {translate('backWithArrow')}
      </Link>
      <Link className="wordmark" href="/" aria-label={translate('homeLink')}>
        CONCE <b>.</b> OUTLET
      </Link>
      {step ? (
        <span className="step-count">0{step} / 03</span>
      ) : (
        <Link data-press="utility" className="cart-link" href={publicLinks.routes.cart}>
          {translate('cart') + '  '}
          {cart.units}
        </Link>
      )}
    </header>
  );
}
