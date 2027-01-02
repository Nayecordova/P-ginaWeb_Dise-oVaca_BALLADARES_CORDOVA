import { useEffect, useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '../../../design-system/atoms/Button/Button';
import { FormField } from '../../../design-system/molecules/FormField/FormField';
import { DashboardLayout } from '../../../design-system/templates/DashboardLayout/DashboardLayout';
import { getCurrentUser } from '../../auth/services/auth.service';
import { useVacas } from '../../vacas/services/vacas.service';
import { createAporte, listAportes, respondAporte, type Aporte } from '../services/aportes.service';

function Aportes() {
  const { vacas, error: vacasError } = useVacas();
  const [selected, setSelected] = useState('');
  const [aportes, setAportes] = useState<Aporte[]>([]);
  const [error, setError] = useState('');
  const vacaId = selected || vacas[0]?.id;

  useEffect(() => {
    if (!vacaId) return;
    listAportes(vacaId).then(setAportes).catch((e: Error) => setError(e.message));
  }, [vacaId]);

  async function run(action: () => Promise<unknown>) {
    setError('');
    try {
      await action();
      setAportes(await listAportes(vacaId));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const amount = Number(new FormData(form).get('amount'));
    run(async () => {
      await createAporte(vacaId, amount);
      form.reset();
    });
  }

  return (
    <div className="stack-md">
      <h1>Aportes</h1>
      {(error || vacasError) && <p role="alert">{error || vacasError}</p>}
      {!vacaId ? (
        <p>Primero crea una vaca.</p>
      ) : (
        <>
          <label>
            Vaca:{' '}
            <select value={vacaId} onChange={(e) => setSelected(e.target.value)}>
              {vacas.map((v) => (
                <option key={v.id} value={v.id}>{v.nombre}</option>
              ))}
            </select>
          </label>
          <form className="stack-md" onSubmit={handleSubmit}>
            <FormField label="Monto ($)" name="amount" type="number" min="0.01" step="0.01" required />
            <Button type="submit">Registrar aporte</Button>
          </form>
          {aportes.length === 0 && <p>Aún no hay aportes.</p>}
          {aportes.map((a) => (
            <div key={a.id} className="stack-md">
              <p>Usuario {a.contributorId}: ${a.amount} ({a.status})</p>
              {a.status === 'pendiente' && (
                <div>
                  <Button onClick={() => run(() => respondAporte(a.id, 'confirmar'))}>Confirmar</Button>{' '}
                  <Button variant="secondary" onClick={() => run(() => respondAporte(a.id, 'rechazar'))}>
                    Rechazar
                  </Button>
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export function AportesPage() {
  if (!getCurrentUser()) return <Navigate to="/login" replace />;

  return (
    <DashboardLayout>
      <Aportes />
    </DashboardLayout>
  );
}
