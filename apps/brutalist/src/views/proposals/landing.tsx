'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from '../../widgets/editorial/hero';

export function Landing() {
  return (
    <ProposalLanding
      design="brutalist"
      sections={[
        'terms',
        'collections',
        'brands',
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
