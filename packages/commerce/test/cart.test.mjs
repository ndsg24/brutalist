import test from 'node:test';
import assert from 'node:assert/strict';
import { CartError, Cart, priceOrder, searchCatalog } from '../src/index.ts';

const p = {
  sku: 'NIKE-01',
  name: 'Sneakers',
  brand: 'Nike',
  category: 'Footwear',
  sizes: ['38', '39'],
  color: 'Red',
  price: 34990,
  stock: 4,
  image: '/test.jpg',
};
test('merges lines by SKU and size and enforces total stock across sizes', () => {
  const cart = Cart.empty().add(p, '38', 2).add(p, '38', 1).add(p, '39', 1);
  assert.equal(cart.lines.length, 2);
  assert.equal(cart.units, 4);
  assert.throws(() => cart.add(p, '39', 1), { name: 'CartError', code: 'stockExceeded' });
  assert.deepEqual(Cart.empty().lines, []);
});

test('rejects invalid quantities and sizes', () => {
  for (const q of [0, -1, 1.5, NaN]) {
    assert.throws(() => Cart.empty().add(p, '38', q));
  }

  assert.throws(
    () => Cart.empty().add(p, '41', 1),
    (error) => error instanceof CartError && error.code === 'invalidSizeOrQuantity',
  );
});

test('prices pickup and delivery in whole pesos', () => {
  const c = Cart.empty().add(p, '38', 2);
  assert.deepEqual(priceOrder(c, 'pickup'), { subtotal: 69980, shipping: 0, total: 69980 });
  assert.equal(priceOrder(c, 'delivery').total, 73970);
  assert.equal(c.remove(p.sku, '38').units, 0);
});

test('restores the cart against the current catalog', () => {
  const c = Cart.restore(
    [
      { sku: p.sku, size: '38', quantity: 2 },
      { sku: 'missing-sku', size: '39', quantity: 5 },
    ],
    [p],
  );
  assert.equal(c.units, 2);
  assert.equal(Cart.restore('malformed', [p]).units, 0);
});

test('filters the catalog by category, brand and size', async () => {
  const port = { list: async () => [p] };
  assert.equal(
    (await searchCatalog(port, { category: 'Footwear', brand: 'Nike', size: '39' })).length,
    1,
  );
  assert.deepEqual(await searchCatalog(port, { size: '36' }), []);
});
