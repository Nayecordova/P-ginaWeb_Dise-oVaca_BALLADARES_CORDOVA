import type { ReactNode } from 'react';
import './Navbar.scss';

export type NavbarProps = {
  title?: string;
  actions?: ReactNode;
};

export function Navbar({ title = 'LaVaca', actions }: NavbarProps) {
  return (
    <header className="navbar">
      <span className="navbar__title">{title}</span>
      {actions && <div className="navbar__actions">{actions}</div>}
    </header>
  );
}
