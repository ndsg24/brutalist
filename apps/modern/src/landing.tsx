'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from './hero';

export function Landing() {
  return (
    <ProposalLanding
      design="modern"
      sections={['assistant', 'brands', 'store', 'questions', 'community', 'story', 'suppliers']}
      Hero={Hero}
    />
  );
}
