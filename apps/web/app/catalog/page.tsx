import { publicMetadata } from '@/shared/seo/page-metadata';
import links from '@/shared/locales/public-links.json';
import { categoryValues, sampleCatalog } from '@/entities/catalog';
import { searchCatalog } from '@conce/commerce';
import { Catalog } from '@/views/shop/catalog';
import '../shop.css';

export const generateMetadata = () => publicMetadata('catalog');

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const category = (await searchParams)[links.categoryParameter];

  return (
    <Catalog
      items={await searchCatalog(sampleCatalog, {})}
      initialCategory={
        category === categoryValues.clothing
          ? 'clothing'
          : category === categoryValues.footwear
            ? 'footwear'
            : ''
      }
    />
  );
}
