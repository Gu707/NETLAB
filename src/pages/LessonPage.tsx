import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ActivityView } from "../components/challenges/ActivityView";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { content } from "../data/content";
import { studentService } from "../services/studentService";
import { trackService } from "../services/trackService";

const btn =
  "inline-block cursor-pointer rounded-xl bg-accent px-5 py-3 font-bold text-[#171717]";

export function LessonPage() {
  const { lessonId = "" } = useParams();
  // key: reinicia o estado ao trocar de aula
  return <LessonFlow key={lessonId} id={lessonId} />;
}

function LessonFlow({ id }: { id: string }) {
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState("");
  const track = trackService
    .all()
    .find((t) =>
      t.modules.some((m) =>
        m.units.some((u) => u.lessons.some((l) => l.id === id)),
      ),
    );
  const lesson = trackService.lesson(id);
  if (!track || !lesson) return <Navigate to="/trilhas" replace />;
  const back = (
    <Link to={`/trilhas/${track.id}`} className="text-muted underline">
      {track.title}
    </Link>
  );
  if (trackService.status(track, studentService.load(), id) === "locked")
    return (
      <Card>
        <h1 className="text-2xl font-bold">Aula bloqueada</h1>
        <p className="my-3">Conclua a aula anterior para abrir esta.</p>
        {back}
      </Card>
    );

  const { objective, summary, source, text, example, activities } = content[id];
  const total = activities.length + 2;
  const activity = activities[step - 2];
  const finished = step === total;
  const next = trackService.pending(track, studentService.load())[0];

  const advance = () => {
    if (step === total - 1) {
      const before = studentService.achievements(studentService.load());
      const xp = studentService.completeLesson(id);
      const fresh = studentService
        .achievements(studentService.load())
        .filter((a) => !before.includes(a))
        .map((a) => a.title);
      setMessage(
        `${xp ? `+${xp} XP` : "Revisão concluída"}${fresh.length ? ` · Nova conquista: ${fresh.join(", ")}` : ""}`,
      );
    }
    setStep(step + 1);
    setSolved(false);
  };

  return (
    <div className="space-y-4">
      {back}
      <h1 className="text-3xl font-extrabold">{lesson.title}</h1>
      <ProgressBar
        value={Math.round((step / total) * 100)}
        label="Progresso da aula"
      />
      <Card className="space-y-4">
        {step === 0 && (
          <>
            <p className="text-muted">Objetivo: {objective}</p>
            <h2 className="font-bold">Explicação</h2>
            <p className="text-xl">
              <span className="whitespace-pre-line">{text}</span>
            </p>
          </>
        )}
        {step === 1 && (
          <>
            <h2 className="font-bold">Exemplo</h2>
            <p className="text-xl">
              <span className="whitespace-pre-line">{example}</span>
            </p>
          </>
        )}
        {activity && (
          <ActivityView
            key={activity.id}
            activity={activity}
            onSolved={() => {
              const xp = studentService.completeActivity(activity.id);
              setMessage(xp ? `+${xp} XP` : "");
              setSolved(true);
            }}
          />
        )}
        {finished && (
          <>
            <h2 className="text-2xl font-bold">✓ Aula concluída</h2>
            <p>{summary}</p>
            <p className="text-sm text-muted">Fonte: {source}</p>
          </>
        )}
        <p role="status" className="font-bold">
          {(solved || finished) && message}
        </p>
        {!finished && (!activity || solved) && (
          <button type="button" onClick={advance} className={btn}>
            {step === total - 1 ? "Concluir aula" : "Continuar"}
          </button>
        )}
        {finished && (
          <Link to={next ? `/aulas/${next.id}` : "/dashboard"} className={btn}>
            {next ? "Próxima aula" : "Voltar ao início"}
          </Link>
        )}
      </Card>
    </div>
  );
}
