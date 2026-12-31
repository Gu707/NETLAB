import { useState } from "react";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { achievements, levels } from "../config/game";
import { studentService } from "../services/studentService";
import { trackService } from "../services/trackService";

const btn = "cursor-pointer rounded-xl border border-line px-4 py-3 font-bold";

export function ProfilePage() {
  const [student, setStudent] = useState(studentService.load);
  const [name, setName] = useState(student.name);
  const [saved, setSaved] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const level = studentService.level(student);
  const next = levels[level.number];
  const unlocked = studentService.achievements(student);
  const initials = student.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const track = trackService.all()[0];
  const { percent } = trackService.progress(track, student);

  const refresh = () => {
    const s = studentService.load();
    setStudent(s);
    setName(s.name);
    setConfirming(false);
  };
  const stats = [
    ["XP", student.xp],
    ["Sequência atual", student.currentStreak],
    ["Maior sequência", student.longestStreak],
    ["Dias de estudo", student.totalStudyDays],
    ["Aulas concluídas", student.completedLessons.length],
    ["Desafios concluídos", student.completedChallenges.length],
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="grid size-16 shrink-0 place-items-center rounded-full bg-accent text-2xl font-extrabold text-[#171717]"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold break-words">
            {student.name}
          </h1>
          <p className="text-muted">
            Nível {level.number}: {level.name}
          </p>
        </div>
      </div>
      <Card className="space-y-3">
        <p>
          {next
            ? `${next.xp - student.xp} XP para ${next.name}`
            : "Nível máximo alcançado"}
        </p>
        <ProgressBar
          label="Progresso para o próximo nível"
          value={
            next
              ? Math.round(
                  ((student.xp - level.xp) / (next.xp - level.xp)) * 100,
                )
              : 100
          }
        />
        <p>
          {track.title}: {percent}% concluído
        </p>
        <ProgressBar label={`Progresso em ${track.title}`} value={percent} />
      </Card>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-line bg-surface p-4"
          >
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="text-3xl font-extrabold">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">Conquistas</h2>
        <ul className="space-y-2">
          {achievements.map((a) => {
            const ok = unlocked.includes(a);
            return (
              <li
                key={a.title}
                className={`rounded-xl border p-3 ${ok ? "border-accent" : "border-line text-muted"}`}
              >
                <span className="font-semibold">{a.title}</span>
                <span className="block text-sm">
                  {ok ? "✓ Desbloqueada" : "Bloqueada"} · {a.requirement}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          studentService.rename(name);
          refresh();
          setSaved(true);
        }}
      >
        <label htmlFor="name" className="block font-bold">
          Seu nome
        </label>
        <div className="flex gap-2">
          <input
            id="name"
            value={name}
            maxLength={30}
            onChange={(e) => {
              setName(e.target.value);
              setSaved(false);
            }}
            className="min-w-0 flex-1 rounded-xl border border-line bg-surface p-3"
          />
          <button type="submit" className={btn}>
            Salvar
          </button>
        </div>
        <p role="status">{saved && "✓ Nome salvo"}</p>
      </form>
      {confirming ? (
        <div className="space-y-2">
          <p role="alert">
            Isso apaga nome, XP, aulas e conquistas deste navegador. Não dá para
            desfazer.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={btn}
              onClick={() => {
                studentService.reset();
                refresh();
                setSaved(false);
              }}
            >
              Sim, apagar tudo
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => setConfirming(false)}
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className={btn}
          onClick={() => setConfirming(true)}
        >
          Zerar progresso
        </button>
      )}
    </div>
  );
}
