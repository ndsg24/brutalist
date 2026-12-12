'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from './hero';

export function Landing() {
  return (
    <ProposalLanding
      design="in-store"
      sections={[
        'collections',
        'brands',
        'community',
        'store',
        'story',
        'terms',
        'guide',
        'suppliers',
      ]}
      Hero={Hero}
    />
  );
}
