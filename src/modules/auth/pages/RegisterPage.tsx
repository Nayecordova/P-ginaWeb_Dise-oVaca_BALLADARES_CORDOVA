import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../design-system/atoms/Button/Button';
import { FormField } from '../../../design-system/molecules/FormField/FormField';
import { AuthLayout } from '../../../design-system/templates/AuthLayout/AuthLayout';
import { register, type RegisterData } from '../services/auth.service';

const FIELDS = [
  { name: 'name', label: 'Nombre', type: 'text' },
  { name: 'lastName', label: 'Apellido', type: 'text' },
  { name: 'identificationNumber', label: 'Cédula', type: 'text' },
  { name: 'email', label: 'Correo electrónico', type: 'email' },
  { name: 'password', label: 'Contraseña', type: 'password', minLength: 8 },
] as const;

export function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget)) as unknown as RegisterData;
    try {
      await register(data);
      navigate('/login');
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <AuthLayout title="Crear cuenta">
      <form className="stack-md" onSubmit={handleSubmit}>
        {FIELDS.map((field) => (
          <FormField key={field.name} {...field} required />
        ))}
        {error && <p role="alert">{error}</p>}
        <Button type="submit">Registrarme</Button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </AuthLayout>
  );
}
