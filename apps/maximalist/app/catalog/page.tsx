import { publicMetadata } from '@conce/storefront/shared/seo/page-metadata';
import links from '@conce/storefront/shared/locales/public-links.json';
import { categoryValues } from '@conce/storefront/entities/catalog';
import { CatalogPage } from '@conce/storefront/views/shop/catalog-page';
import '@conce/storefront/runtime/shop.css';

export const generateMetadata = () => publicMetadata('catalog');

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const category = (await searchParams)[links.categoryParameter];

  return (
    <CatalogPage
      category={
        category === categoryValues.clothing
          ? 'clothing'
          : category === categoryValues.footwear
            ? 'footwear'
            : ''
      }
    />
  );
}
