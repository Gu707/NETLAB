export type Lesson = {
  id: string;
  title: string;
  estimatedTime: number;
  xpReward: number;
};
export type Unit = { id: string; title: string; lessons: Lesson[] };
export type Module = {
  id: string;
  title: string;
  description: string;
  units: Unit[];
};
export type Track = {
  id: string;
  title: string;
  description: string;
  modules: Module[];
};
export type Student = {
  name: string;
  xp: number;
  currentStreak: number;
  completedLessons: string[];
  completedChallenges: string[];
  longestStreak: number;
  totalStudyDays: number;
  lastStudyDate: string;
  studyDates: string[];
};
export type LessonStatus = "done" | "current" | "locked";

export type Activity = {
  id: string;
  question: string;
  explanation: string;
  hint?: string;
} & (
  | {
      kind: "choice";
      label: "Múltipla escolha" | "Verdadeiro ou falso" | "Identificação";
      options: string[];
      answer: string;
    }
  | { kind: "match"; pairs: [string, string][] }
  | { kind: "order"; items: string[] }
);
export type LessonContent = {
  objective: string;
  summary: string;
  source: string;
  text: string;
  example: string;
  activities: Activity[];
};
