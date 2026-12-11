import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { CartError, type CartErrorCode, type CartLine } from '@conce/commerce';

import { Button } from '@/shared/ui/atoms/button';
import { useProductText } from '@/entities/catalog/use-product-text';
import { useSelection } from '@/features/checkout';
import { Quantity } from '@/shared/ui/molecules/quantity-stepper';
import { swatches } from '@/entities/catalog';

export function OrderLine({ line, editable }: { line: CartLine; editable: boolean }) {
  const { t: translate } = useTranslation('common');

  const { mutate } = useSelection();
  const { product } = line;
  const { productName, colorName, clp } = useProductText(product);
  const [error, setError] = useState<CartErrorCode | 'invalidQuantity' | null>(null);

  const updateLine = (size: string, quantity: number) => {
    try {
      mutate((cart) => cart.remove(line.sku, line.size).add(product, size, quantity));
      setError(null);
    } catch (cause) {
      setError(cause instanceof CartError ? cause.code : 'invalidQuantity');
    }
  };

  return (
    <article className="order-line">
      <img src={product.image} alt={productName} />
      <div className="line-details">
        <small>{product.brand}</small>
        <h3>{productName}</h3>
        <p>
          <i style={{ background: swatches[product.color] }} /> {colorName} · {clp(product.price)}
          {' ' + translate('perUnit')}
        </p>
        {editable ? (
          <div className="size-list">
            {translate('size') + ' '}{' '}
            {product.sizes.map((size) => (
              <Button
                variant="utility"
                aria-pressed={size === line.size}
                key={size}
                onClick={() => updateLine(size, line.quantity)}
              >
                {size}
              </Button>
            ))}
          </div>
        ) : (
          <p>
            {translate('sizePrefix')}
            {line.size} × {line.quantity}
          </p>
        )}
      </div>
      <div className="line-price">
        <strong>{clp(product.price * line.quantity)}</strong>
        {editable && (
          <>
            <Quantity
              label={productName}
              value={line.quantity}
              max={product.stock}
              onChange={(quantity) => updateLine(line.size, quantity)}
            />
            <Button
              variant="text"
              className="text-action"
              onClick={() => mutate((cart) => cart.remove(line.sku, line.size))}
            >
              {translate('remove')}
            </Button>
          </>
        )}
      </div>
      {error && <small role="alert">{translate(error)}</small>}
    </article>
  );
}
