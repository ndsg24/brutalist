'use client';

import { useRef, useState } from 'react';
import { useProposalMotion } from './use-proposal-motion';
import { designSections, type DesignId } from '@/shared/designs/registry';
import { StoreOverlays } from '@/widgets/editorial/store-overlays';
import { ProposalHeader } from './header';
import { ProposalHero } from './hero';
import { EditorialSection, ProposalFooter } from './editorial-sections';

export function ProposalLanding({ design }: { design: DesignId }) {
  const [intent, open] = useState('');
  const root = useRef<HTMLElement>(null);
  useProposalMotion(root, design);

  return (
    <>
      <ProposalHeader design={design} onOpen={open} />
      <main ref={root} className="proposal-landing">
        <ProposalHero design={design} onOpen={open} />
        {designSections[design].map((section) => (
          <EditorialSection key={section} section={section} design={design} onOpen={open} />
        ))}
      </main>
      <ProposalFooter onOpen={open} />
      <StoreOverlays intent={intent} onChange={open} />
    </>
  );
}
