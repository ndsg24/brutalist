'use client';

import dynamic from 'next/dynamic';

export const LazyInquiry = dynamic(() => import('./index').then((module) => module.Inquiry), {
  ssr: false,
});
