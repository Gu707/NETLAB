import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { DashboardPage } from '../pages/DashboardPage'
import { SoonPage } from '../pages/SoonPage'
import { TrackPage } from '../pages/TrackPage'
import { TracksPage } from '../pages/TracksPage'

// HashRouter: recarregar qualquer rota no GitHub Pages não gera 404.
export function AppRoutes() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/trilhas" element={<TracksPage />} />
          <Route path="/trilhas/:trackId" element={<TrackPage />} />
          <Route path="/aulas/:lessonId" element={<SoonPage title="Aula" />} />
          <Route path="/perfil" element={<SoonPage title="Perfil" />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
