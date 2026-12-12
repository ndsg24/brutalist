import { notFound } from 'next/navigation';
import { CatalogPage } from '@/views/shop/catalog-page';
import { Checkout } from '@/views/shop/checkout';
import links from '@/shared/locales/public-links.json';
import { designMetadata } from '@/shared/designs/metadata';
import '../../../shop.css';

export const dynamicParams = false;

export const generateStaticParams = () =>
  Object.values(links.routes).map((route) => ({ view: route.slice(1) }));
type Props = { params: Promise<{ design: string; view: string }> };

export async function generateMetadata({ params }: Props) {
  const { design, view } = await params;

  return designMetadata(design, view);
}

export default async function Page({ params }: Props) {
  const path = '/' + (await params).view;

  if (path === links.routes.catalog) {
    return <CatalogPage category="" />;
  }

  if (path === links.routes.cart) {
    return <Checkout step={1} />;
  }

  if (path === links.routes.delivery) {
    return <Checkout step={2} />;
  }

  if (path === links.routes.payment) {
    return <Checkout step={3} />;
  }

  notFound();
}
