import type { ComponentProps } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'utility' | 'text';
type ButtonProps = ComponentProps<'button'> & { variant: ButtonVariant };

export function Button({ variant, type = 'button', className, ...attributes }: ButtonProps) {
  const surface = variant === 'primary' || variant === 'secondary' ? variant : '';

  return (
    <button
      type={type}
      data-press={variant}
      className={[surface, className].filter(Boolean).join(' ') || undefined}
      {...attributes}
    />
  );
}
