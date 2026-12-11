export interface Product {
  readonly sku: string;
  readonly name: string;
  readonly brand: string;
  readonly category: string;
  readonly sizes: readonly string[];
  readonly color: string;
  readonly price: number;
  readonly stock: number;
  readonly image: string;
  readonly previousPrice?: number;
}

export interface CartItem {
  readonly sku: string;
  readonly size: string;
  readonly quantity: number;
}

export interface CartLine extends CartItem {
  readonly product: Product;
}

export type CartErrorCode = 'invalidSizeOrQuantity' | 'stockExceeded';

export class CartError extends RangeError {
  readonly code: CartErrorCode;
  constructor(code: CartErrorCode) {
    super(
      code === 'stockExceeded'
        ? 'Quantity exceeds available stock.'
        : 'Choose a valid size and quantity.',
    );
    this.name = 'CartError';
    this.code = code;
  }
}

export class Cart {
  readonly lines: readonly CartLine[];
  private constructor(lines: readonly CartLine[]) {
    this.lines = Object.freeze(lines.map((x) => Object.freeze({ ...x })));
  }

  static empty() {
    return new Cart([]);
  }

  static restore(data: unknown, catalog: readonly Product[]) {
    let cart = Cart.empty();

    if (!Array.isArray(data)) {
      return cart;
    }

    for (const row of data) {
      if (!row || typeof row !== 'object') {
        continue;
      }

      const product = catalog.find((p) => p.sku === row.sku);

      if (!product) {
        continue;
      }

      try {
        cart = cart.add(product, row.size, row.quantity);
      } catch {
        /* Stale entries do not invalidate the other lines. */
      }
    }

    return cart;
  }

  get units() {
    return this.lines.reduce((sum, line) => sum + line.quantity, 0);
  }

  add(product: Product, size: string, quantity: number) {
    if (!Number.isSafeInteger(quantity) || quantity < 1 || !product.sizes.includes(size)) {
      throw new CartError('invalidSizeOrQuantity');
    }

    const allocated = this.lines
      .filter((l) => l.sku === product.sku)
      .reduce((n, l) => n + l.quantity, 0);

    if (allocated + quantity > product.stock) {
      throw new CartError('stockExceeded');
    }

    const match = (l: CartItem) => l.sku === product.sku && l.size === size;
    const current = this.lines.find(match);

    return new Cart(
      current
        ? this.lines.map((l) => (match(l) ? { ...l, quantity: l.quantity + quantity } : l))
        : [...this.lines, { product, sku: product.sku, size, quantity }],
    );
  }

  remove(sku: string, size: string) {
    return new Cart(this.lines.filter((l) => l.sku !== sku || l.size !== size));
  }

  snapshot(): CartItem[] {
    return this.lines.map(({ sku, size, quantity }) => ({ sku, size, quantity }));
  }
}
