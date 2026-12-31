import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { ChallengePage } from "../pages/ChallengePage";
import { LessonPage } from "../pages/LessonPage";
import { UnitPage } from "../pages/UnitPage";
import { DashboardPage } from "../pages/DashboardPage";
import { ProfilePage } from "../pages/ProfilePage";
import { TrackPage } from "../pages/TrackPage";
import { TracksPage } from "../pages/TracksPage";

// HashRouter: recarregar qualquer rota no GitHub Pages não gera 404.
export function AppRoutes() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/trilhas" element={<TracksPage />} />
          <Route path="/trilhas/:trackId" element={<TrackPage />} />
          <Route path="/aulas/:lessonId" element={<LessonPage />} />
          <Route path="/unidades/:unitId" element={<UnitPage />} />
          <Route path="/desafios/:challengeId" element={<ChallengePage />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
