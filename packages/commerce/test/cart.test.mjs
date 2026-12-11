import test from 'node:test';
import assert from 'node:assert/strict';
import { Cart, priceOrder, searchCatalog } from '../src/index.ts';
const p = {
  sku: 'NIKE-01',
  name: 'Zapatillas',
  brand: 'Nike',
  category: 'Calzado',
  sizes: ['38', '39'],
  color: 'Rojo',
  price: 34990,
  stock: 4,
  image: '/test.jpg',
};
test('acumula líneas por SKU y talla y respeta el stock total del modelo', () => {
  const cart = Cart.empty().add(p, '38', 2).add(p, '38', 1).add(p, '39', 1);
  assert.equal(cart.lines.length, 2);
  assert.equal(cart.units, 4);
  assert.throws(() => cart.add(p, '39', 1));
  assert.deepEqual(Cart.empty().lines, []);
});
test('rechaza cantidades y tallas inválidas', () => {
  for (const q of [0, -1, 1.5, NaN]) assert.throws(() => Cart.empty().add(p, '38', q));
  assert.throws(() => Cart.empty().add(p, '41', 1));
});
test('calcula el total en pesos enteros para retiro y despacho', () => {
  const c = Cart.empty().add(p, '38', 2);
  assert.deepEqual(priceOrder(c, 'pickup'), { subtotal: 69980, shipping: 0, total: 69980 });
  assert.equal(priceOrder(c, 'delivery').total, 73970);
  assert.equal(c.remove(p.sku, '38').units, 0);
});
test('restaura una selección validándola contra el catálogo vigente', () => {
  const c = Cart.restore(
    [
      { sku: p.sku, size: '38', quantity: 2 },
      { sku: 'no-existe', size: '39', quantity: 5 },
    ],
    [p],
  );
  assert.equal(c.units, 2);
  assert.equal(Cart.restore('malformado', [p]).units, 0);
});
test('combina categoría, marca y talla al consultar el catálogo', async () => {
  const port = { list: async () => [p] };
  assert.equal(
    (await searchCatalog(port, { category: 'Calzado', brand: 'Nike', size: '39' })).length,
    1,
  );
  assert.deepEqual(await searchCatalog(port, { size: '36' }), []);
});
