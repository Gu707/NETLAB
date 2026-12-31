import { Link, useParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { trackService } from '../services/trackService'

export function SoonPage({ title }: { title: string }) {
  const lesson = trackService.lesson(useParams().lessonId)
  return (
    <Card>
      <h1 className="text-3xl font-extrabold">{lesson?.title ?? title}</h1>
      <p className="my-3 text-muted">Esta tela chega nos próximos blocos.</p>
      <Link to="/dashboard" className="underline">Voltar ao início</Link>
    </Card>
  )
}
