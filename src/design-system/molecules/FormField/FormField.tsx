import type { InputHTMLAttributes } from 'react';
import { Input } from '../../atoms/Input/Input';
import { Label } from '../../atoms/Label/Label';
import './FormField.scss';

export type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  label: string;
  error?: string;
  hint?: string;
  inputClassName?: string;
};

export function FormField({
  label,
  error,
  hint,
  id,
  name,
  inputClassName,
  'aria-describedby': ariaDescribedBy,
  ...inputProps
}: FormFieldProps) {
  const inputId = id ?? name;
  const descriptionId = inputId ? `${inputId}-description` : undefined;
  const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="form-field">
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        {...inputProps}
        id={inputId}
        name={name}
        className={inputClassName}
        aria-invalid={error ? true : inputProps['aria-invalid']}
        aria-describedby={describedBy}
      />
      {(error || hint) && (
        <p id={descriptionId} className={`form-field__message${error ? ' form-field__message--error' : ''}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
