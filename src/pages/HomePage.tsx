import { Card } from '../components/ui/Card'
import { NetworkMark } from '../components/ui/NetworkMark'

export function HomePage() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[3fr_2fr]">
      <div>
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">
          Aprenda redes. Conecte conhecimentos. Evolua.
        </h1>
        <p className="mt-5 max-w-prose text-xl text-muted">
          Um laboratório para estudar Redes de Computadores na prática.
        </p>
        <Card className="mt-8">
          <h2 className="text-xl font-bold">Sua jornada está sendo preparada</h2>
          <p className="mt-1 text-muted">As trilhas e aulas chegam nas próximas etapas.</p>
        </Card>
      </div>
      <NetworkMark />
    </div>
  )
}
