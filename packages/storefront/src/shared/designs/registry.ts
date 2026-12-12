import paths from '../locales/public-links.json';

export const designIds = [
  'brutalist',
  'ecommerce',
  'minimalist',
  'modern',
  'lookbook',
  'wholesale',
  'in-store',
] as const;

export type DesignId = (typeof designIds)[number];

export type SectionKind =
  | 'terms'
  | 'collections'
  | 'brands'
  | 'guide'
  | 'community'
  | 'story'
  | 'store'
  | 'suppliers'
  | 'list'
  | 'questions'
  | 'assistant';

export const designIndexPath = '/designs';

export function designPath(id: DesignId) {
  return designIndexPath + '/' + id;
}

export function isDesign(value: string): value is DesignId {
  return designIds.some((id) => value === id);
}

export function storefrontLinks(id?: DesignId, categoryRoutes = !!id) {
  const base = id ? designPath(id) : '';

  return {
    home: base || '/',
    catalog: base + paths.routes.catalog,
    cart: base + paths.routes.cart,
    delivery: base + paths.routes.delivery,
    payment: base + paths.routes.payment,
    clothingCatalog: categoryRoutes
      ? base + paths.routes.catalog + '/clothing'
      : paths.clothingCatalog,
    footwearCatalog: categoryRoutes
      ? base + paths.routes.catalog + '/footwear'
      : paths.footwearCatalog,
  };
}
