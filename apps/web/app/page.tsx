import { Editorial } from '@/widgets/editorial';

import { publicMetadata } from '@/shared/seo/page-metadata';
import { StoreStructuredData } from './store-structured-data';

export const generateMetadata = () => publicMetadata('home');

export default function Home() {
  return (
    <>
      <StoreStructuredData />
      <Editorial />
    </>
  );
}
