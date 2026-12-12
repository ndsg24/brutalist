import { ShopView, shopViewParams } from '@conce/storefront/views/shop/shop-view';
import { designMetadata } from '@conce/storefront/shared/designs/metadata';

export const dynamicParams = false;

export const generateStaticParams = shopViewParams;

export async function generateMetadata({ params }: { params: Promise<{ view: string }> }) {
  return designMetadata('minimalist', (await params).view);
}

export default ShopView;
