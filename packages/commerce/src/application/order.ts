import type { Cart, Product } from '../domain/cart.ts';

export type Delivery = 'pickup' | 'delivery';

export function priceOrder(cart: Cart, method: Delivery) {
  const subtotal = cart.lines.reduce((n, l) => n + l.product.price * l.quantity, 0);
  const shipping = method === 'delivery' && cart.units ? 3990 : 0;

  return { subtotal, shipping, total: subtotal + shipping };
}

export interface CatalogRepository {
  list(): Promise<readonly Product[]>;
}

export interface SelectionStorage {
  read(): unknown;
  write(lines: ReturnType<Cart['snapshot']>): void;
}

export interface CatalogQuery {
  category?: string;
  brand?: string;
  size?: string;
}

export function filterProducts(products: readonly Product[], q: CatalogQuery) {
  return products.filter(
    (p) =>
      (!q.category || p.category === q.category) &&
      (!q.brand || p.brand === q.brand) &&
      (!q.size || p.sizes.includes(q.size)),
  );
}

export async function searchCatalog(port: CatalogRepository, q: CatalogQuery) {
  return filterProducts(await port.list(), q);
}
