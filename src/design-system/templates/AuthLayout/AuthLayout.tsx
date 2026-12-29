import type { ReactNode } from 'react';
import './AuthLayout.scss';

export type AuthLayoutProps = {
  children: ReactNode;
  title?: string;
};

export function AuthLayout({ children, title = 'LaVaca' }: AuthLayoutProps) {
  return (
    <main className="auth-layout">
      <section className="auth-layout__card" aria-label={title}>
        <h1 className="auth-layout__title">{title}</h1>
        {children}
      </section>
    </main>
  );
}
