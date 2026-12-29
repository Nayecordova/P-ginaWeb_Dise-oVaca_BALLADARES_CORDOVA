import { Button } from '../../atoms/Button/Button';
import { MemberChip } from '../../molecules/MemberChip/MemberChip';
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
          <MemberChip key={nombreIntegrante} name={nombreIntegrante} />
        ))}
      </div>
      <Button onClick={() => onAportar?.(id)}>Aportar</Button>
    </article>
  );
}
