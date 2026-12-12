import { notFound } from 'next/navigation';
import { isDesign } from '@/shared/designs/registry';
import { designMetadata } from '@/shared/designs/metadata';
import { ProposalLanding } from '@/views/proposals/landing';

import { StoreStructuredData } from '../../store-structured-data';

type Props = { params: Promise<{ design: string }> };

export async function generateMetadata({ params }: Props) {
  return designMetadata((await params).design);
}

export default async function Page({ params }: Props) {
  const { design } = await params;

  if (!isDesign(design)) {
    notFound();
  }

  return (
    <>
      <StoreStructuredData design={design} />
      <ProposalLanding design={design} />
    </>
  );
}
