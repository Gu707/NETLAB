import { ArrowRight, Check, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import type { Lesson, LessonStatus } from "../../types";

const styles = {
  done: { Icon: Check, text: "Concluída" },
  current: { Icon: ArrowRight, text: "Atual" },
  locked: { Icon: Lock, text: "Bloqueada: conclua a aula anterior" },
};

export function LessonItem({
  lesson,
  status,
}: {
  lesson: Lesson;
  status: LessonStatus;
}) {
  const { Icon, text } = styles[status];
  const body = (
    <>
      <Icon
        size={20}
        aria-hidden
        className={status === "locked" ? "text-muted" : "text-accent"}
      />
      <span>
        <span className="block font-semibold">{lesson.title}</span>
        <span className="block text-sm text-muted">
          {text} · {lesson.estimatedTime} min · {lesson.xpReward} XP
        </span>
      </span>
    </>
  );
  const box = "flex items-center gap-3 rounded-xl border p-3";
  return status === "locked" ? (
    <div className={`${box} border-line`}>{body}</div>
  ) : (
    <Link to={`/aulas/${lesson.id}`} className={`${box} border-accent`}>
      {body}
    </Link>
  );
}
