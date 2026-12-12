import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { designIds, isDesign } from '@/shared/designs/registry';
import { DesignScope } from '@/shared/designs/scope';
import '@/views/proposals/directions.css';

export const dynamicParams = false;

export const generateStaticParams = () => designIds.map((design) => ({ design }));

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ design: string }>;
}) {
  const { design } = await params;

  if (!isDesign(design)) {
    notFound();
  }

  return <DesignScope design={design}>{children}</DesignScope>;
}
