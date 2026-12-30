import { Link, Outlet } from 'react-router-dom'
import { ThemeToggle } from '../ui/ThemeToggle'

export function AppLayout() {
  return (
    <div className="mx-auto min-h-dvh max-w-5xl px-4 sm:px-8">
      <header className="flex items-center justify-between border-b border-line py-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          NETLAB<span className="text-accent">.</span>
        </Link>
        <ThemeToggle />
      </header>
      <main className="py-10 sm:py-16">
        <Outlet />
      </main>
    </div>
  )
}
