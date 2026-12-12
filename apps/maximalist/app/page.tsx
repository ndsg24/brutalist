import { Editorial } from '@maximalist/widgets/editorial';

import { publicMetadata } from '@conce/storefront/shared/seo/page-metadata';
import { StoreStructuredData } from '@conce/storefront/runtime/store-structured-data';

export const generateMetadata = () => publicMetadata('home');

export default function Home() {
  return (
    <>
      <StoreStructuredData />
      <Editorial />
    </>
  );
}
