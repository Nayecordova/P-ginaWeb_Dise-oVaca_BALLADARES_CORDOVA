import { DashboardLayout } from '../../../../design-system/templates/DashboardLayout/DashboardLayout';
import { VacaCard } from '../../../../design-system/organisms/VacaCard/VacaCard';
import { useVacas } from '../../services/vacas.service';

export function VacasListPage() {
  const vacas = useVacas();

  return (
    <DashboardLayout>
      <div className="stack-md">
        <h1>Mis vacas</h1>
        <div className="grid-cards">
          {vacas.map((vaca) => (
            <VacaCard
              key={vaca.id}
              id={vaca.id}
              nombre={vaca.nombre}
              recaudado={vaca.recaudado}
              meta={vaca.meta}
              integrantes={vaca.integrantes}
              onAportar={(id) => console.log('aportar a', id)}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
