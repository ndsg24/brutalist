import Image from 'next/image';
import { createContext, useContext, type ReactNode } from 'react';
export const BrandGroup = createContext(0);
const groups = [
  ['Levi’s', 'Vans', 'New Balance', 'Lacoste'],
  ['Converse', 'Fila', 'CAT', 'Skechers'],
  ['HOKA', 'Dockers', 'Lippi', 'Hush Puppies'],
  ['Umbro', 'Steve Madden', 'Pollini', 'Zappa'],
];
export function BrandTag({
  slot,
  className,
  children,
}: {
  slot: number;
  className: string;
  children: ReactNode;
}) {
  const group = useContext(BrandGroup),
    brand = groups[group][slot],
    id = group * 4 + slot + 1;
  return (
    <button
      className={className}
      type="button"
      data-alternate={!!group}
      data-action={'Consultar / ' + brand}
      aria-label={'Consultar por ' + brand}
    >
      {children}
      {!!group && (
        <>
          <Image
            width={150}
            height={75}
            unoptimized
            className="alternate-logo"
            src={'/design/brand-' + id + '.svg'}
            alt=""
          />
          <span className="tag-number">{String(id).padStart(2, '0')}/16</span>
        </>
      )}
    </button>
  );
}
