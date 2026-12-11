import { publicMetadata } from '@/shared/seo/page-metadata';
import links from '@/shared/locales/public-links.json';
import { categoryValues } from '@/entities/catalog';
import { CatalogPage } from '@/views/shop/catalog-page';
import '../shop.css';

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
