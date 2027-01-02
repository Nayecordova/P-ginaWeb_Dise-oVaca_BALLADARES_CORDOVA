import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LoginForm, type LoginCredentials } from '../../../design-system/organisms/LoginForm/LoginForm';
import { AuthLayout } from '../../../design-system/templates/AuthLayout/AuthLayout';
import { login } from '../services/auth.service';

export function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin(credentials: LoginCredentials) {
    setError(undefined);
    setSubmitting(true);
    try {
      await login(credentials);
      navigate('/vacas');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <LoginForm onSubmit={handleLogin} error={error} submitting={submitting} />
      <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </AuthLayout>
  );
}
