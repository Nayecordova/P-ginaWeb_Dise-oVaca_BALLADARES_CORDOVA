import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Button } from '../../../design-system/atoms/Button/Button';
import { FormField } from '../../../design-system/molecules/FormField/FormField';
import { DashboardLayout } from '../../../design-system/templates/DashboardLayout/DashboardLayout';
import { getCurrentUser, type User } from '../../auth/services/auth.service';
import { updatePerfil } from '../services/perfil.service';

const FIELDS = [
  { name: 'name', label: 'Nombre', type: 'text' },
  { name: 'lastName', label: 'Apellido', type: 'text' },
  { name: 'identificationNumber', label: 'Cédula', type: 'text' },
  { name: 'email', label: 'Correo electrónico', type: 'email' },
] as const;

export function PerfilPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const user = getCurrentUser();

  if (!user) return <Navigate to="/login" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as unknown as Omit<User, 'id'>;
    try {
      await updatePerfil(user!.id, data);
      setMessage('Perfil actualizado');
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  function logout() {
    localStorage.removeItem('lavaca-user');
    navigate('/login');
  }

  return (
    <DashboardLayout>
      <div className="stack-md">
        <h1>Mi perfil</h1>
        <form className="stack-md" onSubmit={handleSubmit}>
          {FIELDS.map((field) => (
            <FormField key={field.name} {...field} defaultValue={user[field.name]} required />
          ))}
          {message && <p role="status">{message}</p>}
          <Button type="submit">Guardar cambios</Button>
        </form>
        <Button variant="secondary" onClick={logout}>Cerrar sesión</Button>
      </div>
    </DashboardLayout>
  );
}
