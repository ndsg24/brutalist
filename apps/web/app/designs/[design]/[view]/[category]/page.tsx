import { notFound } from 'next/navigation';
import { CatalogPage } from '@/views/shop/catalog-page';
import links from '@/shared/locales/public-links.json';
import { designMetadata } from '@/shared/designs/metadata';
import '../../../../shop.css';

export const dynamicParams = false;

export const generateStaticParams = () =>
  ['clothing', 'footwear'].map((category) => ({ view: links.routes.catalog.slice(1), category }));
type Props = { params: Promise<{ design: string; view: string; category: string }> };

export async function generateMetadata({ params }: Props) {
  const { design, view } = await params;

  return designMetadata(design, view);
}

export default async function Page({ params }: Props) {
  const { view, category } = await params;

  if ('/' + view !== links.routes.catalog || (category !== 'clothing' && category !== 'footwear')) {
    notFound();
  }

  return <CatalogPage category={category} />;
}
