export type Lesson = { id: string; title: string; estimatedTime: number; xpReward: number }
export type Unit = { id: string; title: string; lessons: Lesson[] }
export type Module = { id: string; title: string; description: string; units: Unit[] }
export type Track = { id: string; title: string; description: string; modules: Module[] }
export type Student = {
  name: string
  xp: number
  currentStreak: number
  completedLessons: string[]
  achievements: string[]
}
export type LessonStatus = 'done' | 'current' | 'locked'
