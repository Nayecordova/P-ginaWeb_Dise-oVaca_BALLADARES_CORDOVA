import './ProgressBar.scss';

type Props = {
  percent: number;
};

export function ProgressBar({ percent }: Props) {
  const safePercent = Number.isFinite(percent) ? Math.min(Math.max(percent, 0), 100) : 0;

  return (
    <div className="progress" role="progressbar" aria-valuenow={safePercent} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress__fill" style={{ width: `${safePercent}%` }} />
    </div>
  );
}
