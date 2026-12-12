import { searchCatalog } from '@conce/commerce';

import { sampleCatalog, type categoryValues } from '@conce/storefront/entities/catalog';
import { Catalog } from './catalog';

export async function CatalogPage({ category }: { category: '' | keyof typeof categoryValues }) {
  return <Catalog initialCategory={category} items={await searchCatalog(sampleCatalog, {})} />;
}
