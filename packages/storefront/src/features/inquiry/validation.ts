import { z } from 'zod';
import { fields, type FormKind } from './forms';

const inquiryValues = z.object({
  name: z.string().trim(),
  company: z.string().trim(),
  city: z.string().trim(),
  phone: z.string().trim(),
  product: z.string().trim(),
  volume: z.string().trim(),
  mode: z.string(),
  category: z.string(),
  detail: z.string().trim(),
});

function schemaFor(kind: FormKind) {
  return inquiryValues.superRefine((values, context) => {
    for (const field of fields[kind]) {
      const value = values[field.key];

      if (field.required && !value) {
        context.addIssue({ code: 'custom', path: [field.key], message: 'requiredField' });
      } else if (field.key === 'phone' && !/^\+?\d{8,15}$/.test(value.replace(/[\s()-]/g, ''))) {
        context.addIssue({ code: 'custom', path: ['phone'], message: 'invalidPhone' });
      } else if (field.options && value && !field.options.some((option) => option === value)) {
        context.addIssue({ code: 'custom', path: [field.key], message: 'invalidOption' });
      }
    }
  });
}

export const inquirySchemas = {
  quick: schemaFor('quick'),
  wholesale: schemaFor('wholesale'),
  supplier: schemaFor('supplier'),
};
