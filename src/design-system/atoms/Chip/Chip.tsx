import './Chip.scss';

type Props = {
  children: string;
};

export function Chip({ children }: Props) {
  return <span className="chip">{children}</span>;
}
