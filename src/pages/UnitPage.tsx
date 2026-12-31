import { Link, Navigate, useParams } from "react-router-dom";
import { LessonItem } from "../components/lessons/LessonItem";
import { content } from "../data/content";
import { studentService } from "../services/studentService";
import { trackService } from "../services/trackService";

export function UnitPage() {
  const { unitId } = useParams();
  for (const track of trackService.all())
    for (const module of track.modules) {
      const unit = module.units.find((u) => u.id === unitId);
      if (unit)
        return (
          <div className="space-y-3">
            <Link to={`/trilhas/${track.id}`} className="text-muted underline">
              {track.title}
            </Link>
            <h1 className="text-3xl font-extrabold">
              {module.title}: {unit.title}
            </h1>
            {unit.lessons.map((l) => (
              <LessonItem
                key={l.id}
                lesson={l}
                status={trackService.status(track, studentService.load(), l.id)}
              />
            ))}
            {unit.lessons
              .filter((l) =>
                studentService.load().completedLessons.includes(l.id),
              )
              .flatMap((l) =>
                content[l.id].activities.map((a, i) => (
                  <Link
                    key={a.id}
                    to={`/desafios/${a.id}`}
                    className="block underline"
                  >
                    Revisar desafio {i + 1}: {l.title}
                  </Link>
                )),
              )}
          </div>
        );
    }
  return <Navigate to="/trilhas" replace />;
}
