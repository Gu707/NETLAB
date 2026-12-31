import { Flame, Trophy, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatCard } from '../components/dashboard/StatCard'
import { LessonItem } from '../components/lessons/LessonItem'
import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { studentService } from '../services/studentService'
import { trackService } from '../services/trackService'

export function DashboardPage() {
  const student = studentService.load()
  const track = trackService.all()[0]
  const { percent, done, total } = trackService.progress(track, student)
  const next = trackService.pending(track, student)
  const level = studentService.level(student)
  const unlocked = studentService.achievements(student)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight">Olá, {student.name}!</h1>
        <p className="text-muted">Sua jornada em redes {done ? 'continua' : 'começa agora'}.</p>
        <p className="font-semibold">Nível {level.number}: {level.name}</p>
      </div>
      <Card>
        <h2 className="text-2xl font-bold">{track.title}</h2>
        <p className="mt-1 mb-3 text-muted">{percent}% concluído · {done} de {total} aulas</p>
        <ProgressBar value={percent} label="Progresso da trilha" />
        {next[0] && (
          <Link to={`/aulas/${next[0].id}`} className="mt-5 block rounded-xl bg-accent py-3 text-center font-bold text-[#171717]">
            {done ? 'Continuar aprendendo' : 'Começar a aprender'}
          </Link>
        )}
      </Card>
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={Zap} value={student.xp} label="XP" />
        <StatCard icon={Flame} value={student.currentStreak} label="Dias seguidos" />
        <StatCard icon={Trophy} value={unlocked.length} label="Conquistas" />
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Próximas atividades</h2>
        {next.slice(0, 3).map((l) => (
          <LessonItem key={l.id} lesson={l} status={trackService.status(track, student, l.id)} />
        ))}
      </section>
      <section>
        <h2 className="text-xl font-bold">Conquistas recentes</h2>
        <p className="text-muted">{unlocked.map((a) => a.title).join(' · ') || 'Nenhuma ainda. Conclua sua primeira aula.'}</p>
      </section>
    </div>
  )
}
