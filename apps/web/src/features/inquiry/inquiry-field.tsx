import { useId } from 'react';
import type { Field } from './forms';

const autocomplete = {
  name: 'name',
  phone: 'tel',
  city: 'address-level2',
  company: 'organization',
} as const;
export function InquiryField({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  const { key, label, placeholder, options, required } = field;
  return (
    <div className="inquiry-field">
      <label htmlFor={id}>
        {label}
        {required ? ' *' : ''}
        {key === 'phone' && <span className="inquiry-phone-icon" aria-hidden="true" />}
      </label>
      <div className="inquiry-entry">
        {options ? (
          <select
            id={id}
            name={key}
            value={value}
            required={required}
            onChange={(e) => onChange(e.target.value)}
          >
            <option value="">{placeholder}</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            name={key}
            type={key === 'phone' ? 'tel' : 'text'}
            autoComplete={
              key in autocomplete ? autocomplete[key as keyof typeof autocomplete] : undefined
            }
            pattern={key === 'phone' ? '\\+?[0-9][0-9\\s]{7,17}' : undefined}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            placeholder={placeholder}
          />
        )}
        <span aria-hidden="true" className="entry-chevron">
          ›
        </span>
      </div>
    </div>
  );
}
