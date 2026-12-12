'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from './hero';

export function Landing() {
  return (
    <ProposalLanding
      design="minimalist"
      sections={['brands', 'collections', 'guide', 'community', 'story', 'store', 'suppliers']}
      Hero={Hero}
    />
  );
}
