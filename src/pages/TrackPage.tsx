import { Link, Navigate, useParams } from "react-router-dom";
import { LessonItem } from "../components/lessons/LessonItem";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { studentService } from "../services/studentService";
import { trackService } from "../services/trackService";

export function TrackPage() {
  const track = trackService.byId(useParams().trackId);
  if (!track) return <Navigate to="/trilhas" replace />;
  const student = studentService.load();
  const { percent } = trackService.progress(track, student);

  return (
    <div className="space-y-4">
      <Link to="/trilhas" className="text-muted underline">
        Trilhas
      </Link>
      <h1 className="text-4xl font-extrabold tracking-tight">{track.title}</h1>
      <p className="text-muted">
        {track.description} {percent}% concluído.
      </p>
      <ProgressBar value={percent} label="Progresso da trilha" />
      {track.modules.map((m, i) => (
        <Card key={m.id} className="space-y-3">
          <h2 className="text-xl font-bold">
            {i + 1}. {m.title}
          </h2>
          <p className="text-muted">{m.description}</p>
          {!m.units.length && <p className="font-semibold">Em breve</p>}
          {m.units.map((u) => (
            <div key={u.id} className="space-y-2">
              <h3 className="text-sm font-semibold">
                <Link to={`/unidades/${u.id}`} className="underline">
                  {u.title}
                </Link>
              </h3>
              {u.lessons.map((l) => (
                <LessonItem
                  key={l.id}
                  lesson={l}
                  status={trackService.status(track, student, l.id)}
                />
              ))}
            </div>
          ))}
        </Card>
      ))}
    </div>
  );
}
