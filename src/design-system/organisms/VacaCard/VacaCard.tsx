import { Button } from '../../atoms/Button/Button';
import { Chip } from '../../atoms/Chip/Chip';
import { VacaProgress } from '../../molecules/VacaProgress/VacaProgress';
import './VacaCard.scss';

type Props = {
  id: string;
  nombre: string;
  recaudado: number;
  meta: number;
  integrantes: string[];
  onAportar?: (id: string) => void;
};

export function VacaCard({ id, nombre, recaudado, meta, integrantes, onAportar }: Props) {
  return (
    <article className="vaca-card">
      <h3 className="vaca-card__title">{nombre}</h3>
      <VacaProgress recaudado={recaudado} meta={meta} />
      <div className="vaca-card__chips">
        {integrantes.map((nombreIntegrante) => (
          <Chip key={nombreIntegrante}>{nombreIntegrante}</Chip>
        ))}
      </div>
      <Button onClick={() => onAportar?.(id)}>Aportar</Button>
    </article>
  );
}
