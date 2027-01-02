import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../design-system/atoms/Button/Button';
import { FormField } from '../../../../design-system/molecules/FormField/FormField';
import { DashboardLayout } from '../../../../design-system/templates/DashboardLayout/DashboardLayout';
import { createVaca } from '../../services/vacas.service';

export function VacaCreatePage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await createVaca({
        name: String(form.get('name')),
        description: String(form.get('description')),
        targetAmount: Number(form.get('targetAmount')),
      });
      navigate('/vacas');
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <DashboardLayout>
      <form className="stack-md" onSubmit={handleSubmit}>
        <h1>Crear vaca</h1>
        <FormField label="Nombre" name="name" required />
        <FormField label="Descripción" name="description" />
        <FormField label="Meta ($)" name="targetAmount" type="number" min="1" step="0.01" required />
        {error && <p role="alert">{error}</p>}
        <Button type="submit">Crear</Button>
      </form>
    </DashboardLayout>
  );
}
