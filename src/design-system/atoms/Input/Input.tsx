import type { InputHTMLAttributes } from 'react';
import './Input.scss';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = '', ...props }: InputProps) {
  return <input className={`input${className ? ` ${className}` : ''}`} {...props} />;
}
