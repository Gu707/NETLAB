import { Link, Navigate, useParams } from 'react-router-dom'
import { LessonItem } from '../components/lessons/LessonItem'
import { studentService } from '../services/studentService'
import { trackService } from '../services/trackService'

export function UnitPage() {
  const { unitId } = useParams()
  for (const track of trackService.all())
    for (const module of track.modules) {
      const unit = module.units.find((u) => u.id === unitId)
      if (unit)
        return (
          <div className="space-y-3">
            <Link to={`/trilhas/${track.id}`} className="text-muted underline">{track.title}</Link>
            <h1 className="text-3xl font-extrabold">{module.title}: {unit.title}</h1>
            {unit.lessons.map((l) => <LessonItem key={l.id} lesson={l} status={trackService.status(track, studentService.load(), l.id)} />)}
          </div>
        )
    }
  return <Navigate to="/trilhas" replace />
}
