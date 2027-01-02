import { Navigate, Route, Routes } from 'react-router-dom';
import { VacasRoutes } from '../modules/vacas/vacas.routes';
import { AportesPage } from '../modules/aportes/pages/AportesPage';
import { PerfilPage } from '../modules/perfil/pages/PerfilPage';
import { LoginPage } from '../modules/auth/pages/LoginPage';
import { RegisterPage } from '../modules/auth/pages/RegisterPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />
      <Route path="/vacas/*" element={<VacasRoutes />} />
      <Route path="/aportes" element={<AportesPage />} />
      <Route path="/perfil" element={<PerfilPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
