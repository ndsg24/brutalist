import { checkoutMetadata } from '@conce/storefront/shared/seo/page-metadata';
import { Checkout } from '@conce/storefront/views/shop/checkout';
import '@conce/storefront/runtime/shop.css';

export const generateMetadata = () => checkoutMetadata('delivery');

export default function Page() {
  return <Checkout step={2} />;
}
