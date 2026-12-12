import { CategoryView, categoryViewParams } from '@conce/storefront/views/shop/category-view';
import { designMetadata } from '@conce/storefront/shared/designs/metadata';

export const dynamicParams = false;

export const generateStaticParams = categoryViewParams;

export async function generateMetadata({ params }: { params: Promise<{ view: string }> }) {
  return designMetadata('minimalist', (await params).view);
}

export default CategoryView;
