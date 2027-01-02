import { Link, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../../../design-system/templates/DashboardLayout/DashboardLayout';
import { VacaCard } from '../../../../design-system/organisms/VacaCard/VacaCard';
import { useVacas } from '../../services/vacas.service';

export function VacasListPage() {
  const { vacas, error } = useVacas();
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="stack-md">
        <h1>Mis vacas</h1>
        <Link to="/vacas/nueva">+ Crear vaca</Link>
        {error && <p role="alert">{error}</p>}
        {!error && vacas.length === 0 && <p>Todavía no tienes vacas.</p>}
        <div className="grid-cards">
          {vacas.map((vaca) => (
            <VacaCard key={vaca.id} {...vaca} onAportar={(id) => navigate(`/vacas/${id}`)} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
