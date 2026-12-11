import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import {
  createContext,
  useContext,
  type CSSProperties,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';

export const BrandGroup = createContext(0);

export const brandGroups = [
  ['Levi’s', 'Vans', 'New Balance', 'Lacoste'],
  ['Converse', 'Fila', 'CAT', 'Skechers'],
  ['HOKA', 'Dockers', 'Lippi', 'Hush Puppies'],
  ['Umbro', 'Steve Madden', 'Pollini', 'Zappa'],
];
// Optical widths of the alternate marks on the 201 px paper tag in Figma.
const printWidths: Record<string, number> = {
  Converse: 159.2,
  Fila: 145,
  CAT: 84.4,
  Skechers: 159.2,
  HOKA: 159.2,
  Dockers: 142.4,
  Lippi: 115.5,
  'Hush Puppies': 159.2,
  Umbro: 134,
  'Steve Madden': 110.7,
  Pollini: 159.2,
  Zappa: 159.2,
};

export function BrandRangeButton({
  rangeIndex,
  ...props
}: ComponentPropsWithoutRef<'button'> & { rangeIndex: number }) {
  const active = useContext(BrandGroup);

  return <button {...props} aria-pressed={rangeIndex === active} />;
}

export function BrandTag({
  slot,
  className,
  children,
}: {
  slot: number;
  className: string;
  children: ReactNode;
}) {
  const { t: translate } = useTranslation('common');

  const group = useContext(BrandGroup);
  const brand = brandGroups[group][slot];
  const id = group * 4 + slot + 1;

  return (
    <button
      className={className}
      type="button"
      data-brand-slot={slot}
      data-alternate={!!group}
      data-action={'inquire:' + brand}
      aria-label={translate('inquireAbout') + brand}
    >
      {children}
      <span className="barcode-reader" aria-hidden="true" />
      {!!group && (
        <>
          <Image
            width={150}
            height={75}
            unoptimized
            className="alternate-logo"
            style={{ '--print-width': printWidths[brand] + 'px' } as CSSProperties}
            src={'/design/brand-' + id + '.svg'}
            alt=""
          />
          <span className="tag-number">{String(id).padStart(2, '0')}/16</span>
        </>
      )}
    </button>
  );
}
