import './Button.scss';

type Props = {
  children: string;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
};

export function Button({ children, variant = 'primary', type = 'button', onClick }: Props) {
  return (
    <button type={type} className={`btn btn--${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
