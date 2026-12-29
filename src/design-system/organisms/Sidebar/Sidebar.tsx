import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.scss';

export type SidebarItem = {
  label: ReactNode;
  to?: string;
};

export type SidebarProps = {
  items: SidebarItem[];
  label?: string;
};

export function Sidebar({ items, label = 'Navegacion principal' }: SidebarProps) {
  return (
    <aside className="sidebar">
      <nav aria-label={label} className="sidebar__nav">
        {items.map((item) =>
          item.to ? (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ) : (
            <span key={String(item.label)} className="sidebar__placeholder">
              {item.label}
            </span>
          ),
        )}
      </nav>
    </aside>
  );
}
