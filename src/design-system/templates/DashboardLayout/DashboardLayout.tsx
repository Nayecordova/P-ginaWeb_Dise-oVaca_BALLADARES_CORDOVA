import type { ReactNode } from 'react';
import './DashboardLayout.scss';

type Props = {
  children: ReactNode;
};

export function DashboardLayout({ children }: Props) {
  return (
    <div className="layout">
      <header className="layout__navbar">LaVaca</header>
      <div className="layout__body">
        <aside className="layout__sidebar">
          <nav aria-label="Navegación principal" className="stack-sm">
            <a href="/vacas">Mis vacas</a>
            <span className="text-muted">Aportes (pronto)</span>
            <span className="text-muted">Perfil (pronto)</span>
          </nav>
        </aside>
        <main className="layout__main">{children}</main>
      </div>
    </div>
  );
}
