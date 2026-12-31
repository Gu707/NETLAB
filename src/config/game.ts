import type { Student } from '../types'

export const XP = { activity: 10, lesson: 50, unit: 100 }

export const levels = [
  { xp: 0, name: 'Iniciante em Redes' },
  { xp: 150, name: 'Explorador Digital' },
  { xp: 400, name: 'Técnico de Redes' },
  { xp: 700, name: 'Analista de Redes' },
  { xp: 1100, name: 'Especialista em Infraestrutura' },
  { xp: 1600, name: 'Arquiteto de Redes' },
]

export const achievements: { title: string; unlocked: (s: Student, units: number) => boolean }[] = [
  { title: 'Primeiro passo', unlocked: (s) => s.completedLessons.length >= 1 },
  { title: 'Primeira unidade', unlocked: (_, units) => units >= 1 },
  { title: 'Em evolução', unlocked: (s) => s.xp >= 300 },
  { title: 'Consistente', unlocked: (s) => s.longestStreak >= 3 },
  { title: 'Desafiador', unlocked: (s) => s.completedChallenges.length >= 5 },
]
