import { sampleCatalog } from '@/entities/catalog';
import { searchCatalog } from '@conce/commerce';
import { Catalog } from '@/views/shop/catalog';
import '../shop.css';
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const q = await searchParams;
  return (
    <Catalog
      items={await searchCatalog(sampleCatalog, {})}
      initialCategory={['Vestuario', 'Calzado'].includes(q.categoria || '') ? q.categoria : ''}
    />
  );
}
