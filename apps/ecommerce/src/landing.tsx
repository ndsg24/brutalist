'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from './hero';

export function Landing() {
  return (
    <ProposalLanding
      design="ecommerce"
      sections={[
        'collections',
        'list',
        'brands',
        'guide',
        'store',
        'questions',
        'community',
        'story',
        'suppliers',
      ]}
      Hero={Hero}
    />
  );
}
