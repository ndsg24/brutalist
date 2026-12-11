'use client';
import { useState } from 'react';
import Link from 'next/link';
import { filterProducts, type Product } from '@conce/commerce';
import { clp } from '@/entities/catalog';
import { useSelection } from '@/features/checkout';
import { Quantity, StoreBar, swatches } from './common';
function ProductCard({
  product: p,
  index,
  sizeFilter,
}: {
  product: Product;
  index: number;
  sizeFilter: string;
}) {
  const [quantity, setQuantity] = useState(1),
    [size, setSize] = useState(''),
    [message, setMessage] = useState('');
  const { mutate } = useSelection();
  const selected = sizeFilter || size || p.sizes[0];
  const add = () => {
    try {
      mutate((c) => c.add(p, selected, quantity));
      setMessage('Agregado al carrito · Talla ' + selected);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'No se pudo agregar.');
    }
  };
  return (
    <article className="product">
      <div className="product-photo">
        <img src={p.image} alt={p.name + ' · ' + p.color} />
        <span className="index-badge">{String(index + 1).padStart(2, '0')}</span>
        {p.previousPrice && <span className="sale-badge">Oferta</span>}
      </div>
      <div className="product-meta">
        <b>{p.brand}</b>
        <span>
          {p.stock} <span className="wide-only">disponibles</span>
          <span className="small-only">uds.</span>
        </span>
      </div>
      <h2>{p.name}</h2>
      <div className="variants">
        <span>
          <i style={{ background: swatches[p.color] }} />
          {p.color}
        </span>
        <div>
          {p.sizes.map((x) => (
            <button
              key={x}
              aria-label={'Talla ' + x + ' para ' + p.name}
              aria-pressed={selected === x}
              className={(size || sizeFilter) && selected === x ? 'chosen' : ''}
              onClick={() => setSize(x)}
              disabled={!!sizeFilter && x !== sizeFilter}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <strong className={'price ' + (p.previousPrice ? 'offer' : '')}>
        {clp(p.price)} {p.previousPrice && <del>{clp(p.previousPrice)}</del>}
      </strong>
      <div className="card-actions">
        <Quantity label={p.name} max={p.stock} value={quantity} onChange={setQuantity} />
        <button className="primary" onClick={add}>
          Agregar
        </button>
      </div>
      <span role="status" className="feedback">
        {message}
      </span>
    </article>
  );
}
export function Catalog({
  items,
  initialCategory = '',
}: {
  items: readonly Product[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState(initialCategory),
    [brand, setBrand] = useState(''),
    [size, setSize] = useState('');
  const results = filterProducts(items, { category, brand, size });
  return (
    <main className="store">
      <StoreBar />
      <section className="catalog-hero">
        <h1>Recién llegado</h1>
        <p>Productos y precios de ejemplo en CLP.</p>
      </section>
      <div className="catalog-body">
        <div className="filters">
          {['', 'Vestuario', 'Calzado'].map((k) => (
            <button key={k} aria-pressed={category === k} onClick={() => setCategory(k)}>
              {k || 'Todo'}
            </button>
          ))}
          <select aria-label="Marca" value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">Marca</option>
            {items.map((p) => (
              <option key={p.sku}>{p.brand}</option>
            ))}
          </select>
          <select aria-label="Talla" value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="">Talla</option>
            {[...new Set(items.flatMap((p) => p.sizes))].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <span>Elige productos para tu carrito.</span>
        </div>
        <section aria-label="Productos" className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.sku} product={p} index={items.indexOf(p)} sizeFilter={size} />
          ))}
        </section>
        {!results.length && (
          <p className="no-results" role="status">
            No encontramos productos con esos filtros.{' '}
            <button
              onClick={() => {
                setBrand('');
                setSize('');
                setCategory('');
              }}
            >
              Limpiar filtros
            </button>
          </p>
        )}
        <div className="catalog-end">
          <p>Puedes ajustar las cantidades en el carrito.</p>
          <Link className="primary" href="/carrito">
            Ver carrito
          </Link>
        </div>
      </div>
    </main>
  );
}
