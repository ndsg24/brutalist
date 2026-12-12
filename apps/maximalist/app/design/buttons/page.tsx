import { notFound } from 'next/navigation';
import { ButtonStudies } from './button-studies';
import copy from '@conce/storefront/shared/locales/button-studies.json';

export const metadata = { title: copy.title, robots: { index: false, follow: false } };

export default function ButtonPreview() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  return <ButtonStudies />;
}
