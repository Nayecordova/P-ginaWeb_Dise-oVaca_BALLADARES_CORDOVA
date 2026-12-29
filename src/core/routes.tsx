import { Navigate, Route, Routes } from 'react-router-dom';
import { VacasListPage } from '../modules/vacas/pages/vacas-list/VacasListPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/vacas" replace />} />
      <Route path="/vacas" element={<VacasListPage />} />
      <Route path="*" element={<Navigate to="/vacas" replace />} />
    </Routes>
  );
}
