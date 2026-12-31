import { achievements, levels, XP } from "../config/game";
import { tracks } from "../data/tracks";
import type { Student } from "../types";

const KEY = "netlab:student:v2";
const OLD_KEY = "netlab:student:v1";
const newStudent: Student = {
  name: "estudante",
  xp: 0,
  currentStreak: 0,
  longestStreak: 0,
  totalStudyDays: 0,
  lastStudyDate: "",
  studyDates: [],
  completedLessons: [],
  completedChallenges: [],
};

// Data local (não UTC), para o dia virar à meia-noite do aluno.
const day = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("sv-SE");
};
const units = () => tracks.flatMap((t) => t.modules.flatMap((m) => m.units));
const doneUnits = (s: Student) =>
  units().filter((u) =>
    u.lessons.every((l) => s.completedLessons.includes(l.id)),
  );

function read(): Student {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return { ...newStudent, ...JSON.parse(saved) };
    // progresso da demonstração não vale para a trilha nova: só o nome é mantido
    const old = JSON.parse(localStorage.getItem(OLD_KEY) ?? "{}");
    return { ...newStudent, name: old.name ?? newStudent.name };
  } catch {
    return newStudent;
  }
}

function write(s: Student) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // armazenamento bloqueado: o progresso não é mantido
  }
}

function save(s: Student) {
  if (s.lastStudyDate !== day()) {
    s.currentStreak = s.lastStudyDate === day(-1) ? s.currentStreak + 1 : 1;
    s.longestStreak = Math.max(s.longestStreak, s.currentStreak);
    s.totalStudyDays += 1;
    s.studyDates = [...s.studyDates, day()].slice(-7);
    s.lastStudyDate = day();
  }
  write(s);
}

export const studentService = {
  rename(name: string) {
    const s = { ...read(), name: name.trim().slice(0, 30) || newStudent.name };
    write(s);
  },
  reset() {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(OLD_KEY);
    } catch {
      // armazenamento bloqueado: não há o que apagar
    }
  },
  week(s: Student) {
    return Array.from({ length: 7 }, (_, i) => {
      const date = day(i - 6);
      return {
        date,
        studied: s.studyDates.includes(date) || s.lastStudyDate === date,
      };
    });
  },
  load(): Student {
    const s = read();
    const alive = s.lastStudyDate === day() || s.lastStudyDate === day(-1);
    return alive ? s : { ...s, currentStreak: 0 };
  },
  completeActivity(id: string) {
    const s = read();
    if (s.completedChallenges.includes(id)) return 0;
    s.completedChallenges = [...s.completedChallenges, id];
    s.xp += XP.activity;
    save(s);
    return XP.activity;
  },
  completeLesson(id: string) {
    const s = read();
    if (s.completedLessons.includes(id)) return 0;
    const before = doneUnits(s).length;
    s.completedLessons = [...s.completedLessons, id];
    const reward =
      units()
        .flatMap((u) => u.lessons)
        .find((l) => l.id === id)?.xpReward ?? 0;
    // a unidade do desafio não soma bônus: o desafio já vale mais
    const bonus = id.startsWith("challenge") ? 0 : XP.unit;
    const gained = reward + (doneUnits(s).length - before) * bonus;
    s.xp += gained;
    save(s);
    return gained;
  },
  level(s: Student) {
    const i = levels.filter((l) => s.xp >= l.xp).length - 1;
    return { number: i + 1, ...levels[i] };
  },
  achievements: (s: Student) =>
    achievements.filter((a) => a.unlocked(s, doneUnits(s).length)),
};
