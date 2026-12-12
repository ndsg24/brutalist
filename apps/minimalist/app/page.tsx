import { designMetadata } from '@conce/storefront/shared/designs/metadata';
import { StoreStructuredData } from '@conce/storefront/runtime/store-structured-data';
import { Landing } from '../src/landing';

export const generateMetadata = () => designMetadata('minimalist');

export default function Home() {
  return (
    <>
      <StoreStructuredData design="minimalist" includeQuestions={false} />
      <Landing />
    </>
  );
}
