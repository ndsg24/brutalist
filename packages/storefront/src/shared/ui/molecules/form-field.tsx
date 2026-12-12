import { useId, type ComponentProps, type ChangeEventHandler, type FocusEventHandler } from 'react';

interface FieldProps {
  label: string;
  placeholder: string;
  error?: string;
  required?: boolean;
  options?: readonly { value: string; label: string }[];
  input?: Pick<ComponentProps<'input'>, 'type' | 'autoComplete'>;
  control: {
    name: string;
    onChange: ChangeEventHandler<HTMLInputElement | HTMLSelectElement>;
    onBlur: FocusEventHandler<HTMLInputElement | HTMLSelectElement>;
    ref: (element: HTMLInputElement | HTMLSelectElement | null) => void;
  };
}

export function FormField({
  label,
  placeholder,
  error,
  required,
  options,
  input,
  control,
}: FieldProps) {
  const id = useId();
  const accessibility = {
    id,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? id + '-error' : undefined,
  };

  return (
    <div className="inquiry-field">
      <label htmlFor={id}>
        {label}
        {required && ' *'}
        {input?.type === 'tel' && <span className="inquiry-phone-icon" aria-hidden="true" />}
      </label>
      <div className="inquiry-entry">
        {options ? (
          <select {...accessibility} {...control}>
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input {...control} {...accessibility} {...input} placeholder={placeholder} />
        )}
        <span aria-hidden="true" className="entry-chevron">
          ›
        </span>
      </div>
      {error && (
        <small id={id + '-error'} className="field-error" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
