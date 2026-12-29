import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../atoms/Button/Button';
import { FormField } from '../../molecules/FormField/FormField';
import './LoginForm.scss';

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void | Promise<void>;
  error?: string;
  submitting?: boolean;
};

export function LoginForm({ onSubmit, error, submitting = false }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({ email, password });
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <FormField
        label="Correo electronico"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@correo.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <FormField
        label="Contrasena"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="Tu contrasena"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={error}
        required
      />
      <Button type="submit">
        {submitting ? 'Ingresando...' : 'Iniciar sesion'}
      </Button>
    </form>
  );
}
