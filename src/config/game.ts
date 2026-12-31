import type { Student } from "../types";

export const XP = { activity: 10, unit: 100 };

export const levels = [
  { xp: 0, name: "Iniciante em Redes" },
  { xp: 1700, name: "Explorador Digital" },
  { xp: 4200, name: "Técnico de Redes" },
  { xp: 6000, name: "Analista de Redes" },
  { xp: 8500, name: "Especialista em Infraestrutura" },
  { xp: 11000, name: "Arquiteto de Redes" },
];

export const achievements: {
  title: string;
  requirement: string;
  unlocked: (s: Student, units: number) => boolean;
}[] = [
  {
    title: "Primeiro passo",
    requirement: "Conclua a primeira aula",
    unlocked: (s) => s.completedLessons.length >= 1,
  },
  {
    title: "Primeira unidade",
    requirement: "Complete uma unidade",
    unlocked: (_, units) => units >= 1,
  },
  {
    title: "Em evolução",
    requirement: "Alcance 300 XP",
    unlocked: (s) => s.xp >= 300,
  },
  {
    title: "Consistente",
    requirement: "Estude 3 dias seguidos",
    unlocked: (s) => s.longestStreak >= 3,
  },
  {
    title: "Desafiador",
    requirement: "Acerte 5 atividades",
    unlocked: (s) => s.completedChallenges.length >= 5,
  },
];
