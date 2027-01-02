import type { ReactNode } from 'react';
import { Navbar } from '../../organisms/Navbar/Navbar';
import { Sidebar } from '../../organisms/Sidebar/Sidebar';
import './DashboardLayout.scss';

type Props = {
  children: ReactNode;
};

export function DashboardLayout({ children }: Props) {
  return (
    <div className="layout">
      <Navbar />
      <div className="layout__body">
        <Sidebar
          items={[
            { label: 'Mis vacas', to: '/vacas' },
            { label: 'Aportes', to: '/aportes' },
            { label: 'Perfil', to: '/perfil' },
          ]}
        />
        <main className="layout__main">{children}</main>
      </div>
    </div>
  );
}
