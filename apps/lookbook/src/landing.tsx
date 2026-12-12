'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from './hero';

export function Landing() {
  return (
    <ProposalLanding
      design="lookbook"
      sections={[
        'collections',
        'brands',
        'terms',
        'guide',
        'community',
        'story',
        'store',
        'suppliers',
      ]}
      Hero={Hero}
    />
  );
}
