import { designMetadata } from '@shop/storefront/shared/designs/metadata';
import { StoreStructuredData } from '@shop/storefront/runtime/store-structured-data';
import { Landing } from '../src/views/proposals/landing';

export const generateMetadata = () => designMetadata('brutalist');

export default function Home() {
  return (
    <>
      <StoreStructuredData design="brutalist" includeQuestions={false} />
      <Landing />
    </>
  );
}
