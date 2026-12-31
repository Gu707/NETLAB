import { Link } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { studentService } from "../services/studentService";
import { trackService } from "../services/trackService";

export function TracksPage() {
  const student = studentService.load();
  return (
    <div className="space-y-4">
      <h1 className="text-4xl font-extrabold tracking-tight">Trilhas</h1>
      {trackService.all().map((t) => {
        const { percent } = trackService.progress(t, student);
        return (
          <Link key={t.id} to={`/trilhas/${t.id}`} className="block">
            <Card>
              <h2 className="text-2xl font-bold">{t.title}</h2>
              <p className="mt-1 mb-3 text-muted">
                {t.description} {percent}% concluído.
              </p>
              <ProgressBar value={percent} label={`Progresso em ${t.title}`} />
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
