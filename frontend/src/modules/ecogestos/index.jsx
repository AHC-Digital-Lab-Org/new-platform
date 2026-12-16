// Punto de entrada del módulo: catálogo público, ficha y plan personal (con sesión).
import { Route, Routes } from 'react-router';
import { RequireAuth } from '@/modules/auth/guards.jsx';
import CatalogoPage from './pages/CatalogoPage.jsx';
import GestoPage from './pages/GestoPage.jsx';
import PlanPage from './pages/PlanPage.jsx';

export default function Ecogestos() {
  return (
    <Routes>
      <Route index element={<CatalogoPage />} />
      <Route path="plan" element={<RequireAuth><PlanPage /></RequireAuth>} />
      <Route path=":codigo" element={<GestoPage />} />
    </Routes>
  );
}
