import { checkoutMetadata } from '@/shared/seo/page-metadata';
import { Checkout } from '@/views/shop/checkout';
import '../shop.css';

export const generateMetadata = () => checkoutMetadata('payment');

export default function Page() {
  return <Checkout step={3} />;
}
