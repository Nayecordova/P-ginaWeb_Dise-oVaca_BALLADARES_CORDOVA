import { Link, useParams } from 'react-router-dom';
import { VacaProgress } from '../../../../design-system/molecules/VacaProgress/VacaProgress';
import { DashboardLayout } from '../../../../design-system/templates/DashboardLayout/DashboardLayout';
import { useVaca } from '../../services/vacas.service';

export function VacaDetailPage() {
  const { id = '' } = useParams();
  const { vaca, aportes, error } = useVaca(id);

  return (
    <DashboardLayout>
      <div className="stack-md">
        <Link to="/vacas">← Volver</Link>
        {error && <p role="alert">{error}</p>}
        {vaca && (
          <>
            <h1>{vaca.nombre}</h1>
            <p>{vaca.descripcion}</p>
            <VacaProgress recaudado={vaca.recaudado} meta={vaca.meta} />
            <h2>Aportes</h2>
            {aportes.length === 0 ? (
              <p>Aún no hay aportes.</p>
            ) : (
              <ul>
                {aportes.map((a) => (
                  <li key={a.id}>Usuario {a.contributorId}: ${a.amount} ({a.status})</li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
