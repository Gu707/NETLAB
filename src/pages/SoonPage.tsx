import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'

export function SoonPage({ title }: { title: string }) {
  return (
    <Card>
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="my-3 text-muted">Esta tela chega nos próximos blocos.</p>
      <Link to="/dashboard" className="underline">Voltar ao início</Link>
    </Card>
  )
}
