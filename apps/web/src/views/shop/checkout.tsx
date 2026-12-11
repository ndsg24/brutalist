'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Cart, priceOrder, type CartLine } from '@conce/commerce';
import { clp } from '@/entities/catalog';
import { useSelection, useDelivery } from '@/features/checkout';
import { Quantity, StoreBar, swatches } from './common';
type Step = 1 | 2 | 3;
const paths = ['/carrito', '/entrega', '/pago'];
function Line({ line: l, editable }: { line: CartLine; editable: boolean }) {
  const { mutate } = useSelection();
  const p = l.product;
  const [error, setError] = useState('');
  const update = (size: string, n: number) => {
    try {
      mutate((c) => c.remove(l.sku, l.size).add(p, size, n));
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Cantidad inválida');
    }
  };
  return (
    <article className="order-line">
      <img src={p.image} alt={p.name} />
      <div className="line-details">
        <small>{p.brand}</small>
        <h3>{p.name}</h3>
        <p>
          <i style={{ background: swatches[p.color] }} /> {p.color} · {clp(p.price)} c/u
        </p>
        {editable ? (
          <div className="size-list">
            Talla {' '}
            {p.sizes.map((s) => (
              <button aria-pressed={s === l.size} key={s} onClick={() => update(s, l.quantity)}>
                {s}
              </button>
            ))}
          </div>
        ) : (
          <p>
            Talla {l.size} × {l.quantity}
          </p>
        )}
      </div>
      <div className="line-price">
        <strong>{clp(p.price * l.quantity)}</strong>
        {editable && (
          <>
            <Quantity
              label={p.name}
              value={l.quantity}
              max={p.stock}
              onChange={(n) => update(l.size, n)}
            />
            <button className="text-action" onClick={() => mutate((c) => c.remove(l.sku, l.size))}>
              Quitar
            </button>
          </>
        )}
      </div>
      {error && <small role="alert">{error}</small>}
    </article>
  );
}
export function Checkout({ step }: { step: Step }) {
  const { cart, mutate } = useSelection(),
    [delivery, setDelivery] = useDelivery(),
    [payment, setPayment] = useState('Tarjeta de crédito'),
    [done, setDone] = useState(false),
    [profile, setProfile] = useState(0);
  const money = priceOrder(cart, delivery);
  const name = delivery === 'pickup' ? 'Retiro en tienda' : 'Despacho a domicilio';
  return (
    <main className="store checkout">
      <StoreBar step={step} />
      <div className="checkout-body">
        <nav aria-label="Pasos de compra" className="steps">
          {['Carrito', 'Entrega', 'Pago'].map((label, i) => (
            <Link
              key={label}
              href={i + 1 <= step ? paths[i] : paths[step - 1]}
              aria-current={step === i + 1 ? 'step' : undefined}
            >
              <span>{i + 1}</span> {label}
            </Link>
          ))}
        </nav>
        {done ? (
          <section className="empty">
            <small>03 / 03</small>
            <h1>Simulación completada</h1>
            <p>No se realizó ningún cobro ni se envió un pedido a la tienda.</p>
            <Link className="primary" href="/catalogo">
              Volver al catálogo
            </Link>
          </section>
        ) : !cart.units ? (
          <>
            <h1>Tu carrito</h1>
            <section className="empty">
              <div className="empty-index">00</div>
              <h2>Tu carrito está vacío</h2>
              <p>Explora el catálogo y agrega tus productos.</p>
              <Link className="primary" href="/catalogo">
                Ver catálogo
              </Link>
            </section>
          </>
        ) : (
          <>
            <div className="checkout-title">
              <h1>{['Tu carrito', 'Elige la entrega', 'Revisa y paga'][step - 1]}</h1>
              {step === 1 && (
                <button className="text-action" onClick={() => mutate(() => Cart.empty())}>
                  Vaciar carrito
                </button>
              )}
            </div>
            <div className="checkout-grid">
              <div>
                {step === 2 ? (
                  <>
                    <h2>Contacto</h2>
                    <p className="sample-profile">
                      <b>Datos de ejemplo</b>
                      <br />
                      {profile ? 'Camila Díaz' : 'Alex Soto'}
                      <br />
                      {profile ? 'camila@example.com' : 'alex@example.com'}
                      <br />
                      <button className="text-action" onClick={() => setProfile((p) => 1 - p)}>
                        Cambiar perfil de ejemplo
                      </button>
                    </p>
                    <h2>Forma de entrega</h2>
                    {(['pickup', 'delivery'] as const).map((m, i) => (
                      <label className="option" key={m}>
                        <input
                          type="radio"
                          name="delivery"
                          checked={delivery === m}
                          onChange={() => setDelivery(m)}
                        />
                        <span>
                          <b>{i ? 'Despacho a domicilio' : 'Retiro en tienda'}</b>
                          <small>{i ? 'Concepción' : 'Lincoyán 877, Concepción'}</small>
                        </span>
                        <strong>{i ? clp(3990) : 'Gratis'}</strong>
                      </label>
                    ))}
                  </>
                ) : (
                  <>
                    {step === 3 && (
                      <>
                        <h2>Medio de pago</h2>
                        {['Tarjeta de crédito', 'Tarjeta de débito'].map((m) => (
                          <label className="option" key={m}>
                            <input
                              type="radio"
                              name="payment"
                              checked={m === payment}
                              onChange={() => setPayment(m)}
                            />
                            {m}
                          </label>
                        ))}
                        <h2>Tu pedido</h2>
                      </>
                    )}
                    {cart.lines.map((l) => (
                      <Line key={l.sku + '-' + l.size} line={l} editable={step === 1} />
                    ))}
                    {step === 1 && (
                      <Link className="secondary" href="/catalogo">
                        Seguir comprando
                      </Link>
                    )}
                  </>
                )}
              </div>
              <aside className="summary">
                <h2>Resumen</h2>
                <dl>
                  <div>
                    <dt>Unidades</dt>
                    <dd>{cart.units}</dd>
                  </div>
                  <div>
                    <dt>Productos</dt>
                    <dd>{clp(money.subtotal)}</dd>
                  </div>
                  <div>
                    <dt>{name}</dt>
                    <dd>{money.shipping ? clp(money.shipping) : 'Gratis'}</dd>
                  </div>
                  <div className="total">
                    <dt>Total</dt>
                    <dd>
                      <small>CLP</small> {clp(money.total)}
                    </dd>
                  </div>
                </dl>
                {step < 3 ? (
                  <Link href={paths[step]} className="primary">
                    {step === 1 ? 'Continuar con la entrega' : 'Continuar al pago'}
                  </Link>
                ) : (
                  <button
                    className="primary"
                    onClick={() => {
                      setDone(true);
                      mutate(() => Cart.empty());
                    }}
                  >
                    Confirmar simulación
                  </button>
                )}
                <p>Simulación de compra · Sin cobros</p>
              </aside>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
