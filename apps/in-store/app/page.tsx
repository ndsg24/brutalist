import { designMetadata } from '@conce/storefront/shared/designs/metadata';
import { StoreStructuredData } from '@conce/storefront/runtime/store-structured-data';
import { Landing } from '../src/landing';

export const generateMetadata = () => designMetadata('in-store');

export default function Home() {
  return (
    <>
      <StoreStructuredData design="in-store" includeQuestions={false} />
      <Landing />
    </>
  );
}
