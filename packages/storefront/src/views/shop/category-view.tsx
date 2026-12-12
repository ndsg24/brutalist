import { notFound } from 'next/navigation';
import { CatalogPage } from '@conce/storefront/views/shop/catalog-page';
import links from '@conce/storefront/shared/locales/public-links.json';

import '@conce/storefront/runtime/shop.css';

export const categoryViewParams = () =>
  ['clothing', 'footwear'].map((category) => ({ view: links.routes.catalog.slice(1), category }));
type Props = { params: Promise<{ view: string; category: string }> };

export async function CategoryView({ params }: Props) {
  const { view, category } = await params;

  if ('/' + view !== links.routes.catalog || (category !== 'clothing' && category !== 'footwear')) {
    notFound();
  }

  return <CatalogPage category={category} />;
}
