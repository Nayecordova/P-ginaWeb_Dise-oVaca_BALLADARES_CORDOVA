import { ProgressBar } from '../../atoms/ProgressBar/ProgressBar';
import './VacaProgress.scss';

type Props = {
  recaudado: number;
  meta: number;
};

export function VacaProgress({ recaudado, meta }: Props) {
  const percent = meta > 0 ? (recaudado / meta) * 100 : 0;

  return (
    <div className="vaca-progress">
      <ProgressBar percent={percent} />
      <p className="vaca-progress__label">
        ${recaudado.toLocaleString()} de ${meta.toLocaleString()}
      </p>
    </div>
  );
}
