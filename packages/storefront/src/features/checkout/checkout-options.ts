import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { useDelivery } from './selection';

const checkoutSchema = z.object({
  delivery: z.enum(['pickup', 'delivery']),
  payment: z.enum(['creditCard', 'debitCard']),
});

export function useCheckoutOptions() {
  const [delivery, saveDelivery] = useDelivery();
  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    values: { delivery, payment: 'creditCard' },
    resetOptions: { keepDirtyValues: true },
  });
  const deliveryInput = form.register('delivery', {
    onChange: (event) => {
      const method = checkoutSchema.shape.delivery.safeParse(event.target.value);

      if (method.success) {
        saveDelivery(method.data);
      }
    },
  });

  return {
    delivery,
    deliveryInput,
    paymentInput: form.register('payment'),
    submit: form.handleSubmit,
  };
}
