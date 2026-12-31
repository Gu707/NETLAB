import { Link, Navigate, useParams } from "react-router-dom";
import { ActivityView } from "../components/challenges/ActivityView";
import { Card } from "../components/ui/Card";
import { content } from "../data/content";
import { studentService } from "../services/studentService";

export function ChallengePage() {
  const { challengeId } = useParams();
  const entry = Object.entries(content).find(([, c]) =>
    c.activities.some((a) => a.id === challengeId),
  );
  const activity = entry?.[1].activities.find((a) => a.id === challengeId);
  if (!entry || !activity) return <Navigate to="/trilhas" replace />;
  // desafio avulso só para revisar o que já foi concluído
  if (!studentService.load().completedLessons.includes(entry[0]))
    return <Navigate to={`/aulas/${entry[0]}`} replace />;
  return (
    <Card className="space-y-4">
      <h1 className="text-3xl font-extrabold">Desafio</h1>
      <ActivityView
        key={activity.id}
        activity={activity}
        onSolved={() => studentService.completeActivity(activity.id)}
      />
      <Link to="/dashboard" className="underline">
        Voltar ao início
      </Link>
    </Card>
  );
}
