'use client';
import Link from 'next/link';
import { useSelection } from '@/features/checkout';
export function StoreBar({ step = 0 }: { step?: number }) {
  const { cart } = useSelection();
  return (
    <header className="store-bar">
      <Link href={['/', '/catalogo', '/carrito', '/entrega'][step]} className="store-back">
        ←  Volver
      </Link>
      <Link className="wordmark" href="/" aria-label="Conce Outlet, inicio">
        CONCE <b>.</b> OUTLET
      </Link>
      {step ? (
        <span className="step-count">0{step} / 03</span>
      ) : (
        <Link className="cart-link" href="/carrito">
          Carrito  {cart.units}
        </Link>
      )}
    </header>
  );
}
export function Quantity({
  value,
  onChange,
  label,
  max = 99,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  max?: number;
}) {
  return (
    <div className="quantity" aria-label={'Cantidad de ' + label}>
      <button
        type="button"
        aria-label={'Restar una unidad de ' + label}
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <output>{value}</output>
      <button
        type="button"
        aria-label={'Sumar una unidad de ' + label}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}
export const swatches: Record<string, string> = {
  Rojo: '#c80012',
  Blanco: '#fff',
  Azul: '#2f4c72',
  Gris: '#88898b',
};
