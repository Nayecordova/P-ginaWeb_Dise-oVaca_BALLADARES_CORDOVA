import { Navigate, Route, Routes } from 'react-router-dom';
import { getCurrentUser } from '../auth/services/auth.service';
import { VacaCreatePage } from './pages/vaca-create/VacaCreatePage';
import { VacaDetailPage } from './pages/vaca-detail/VacaDetailPage';
import { VacasListPage } from './pages/vacas-list/VacasListPage';

export function VacasRoutes() {
  if (!getCurrentUser()) return <Navigate to="/login" replace />;

  return (
    <Routes>
      <Route index element={<VacasListPage />} />
      <Route path="nueva" element={<VacaCreatePage />} />
      <Route path=":id" element={<VacaDetailPage />} />
    </Routes>
  );
}
