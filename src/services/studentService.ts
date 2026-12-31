import type { Student } from '../types'

const KEY = 'netlab:student:v1'
const newStudent: Student = { name: 'estudante', xp: 0, currentStreak: 0, completedLessons: [], achievements: [] }

// Somente leitura por enquanto; a gravação entra no bloco 2.
export const studentService = {
  load(): Student {
    try {
      return { ...newStudent, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
    } catch {
      return newStudent
    }
  },
}
