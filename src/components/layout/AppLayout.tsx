import { House, Route as RouteIcon, User } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ThemeToggle } from "../ui/ThemeToggle";

const links = [
  { to: "/dashboard", label: "Início", Icon: House },
  { to: "/trilhas", label: "Trilhas", Icon: RouteIcon },
  { to: "/perfil", label: "Perfil", Icon: User },
];

export function AppLayout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    // leitores de tela e teclado partem do conteúdo da nova página
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="mx-auto min-h-dvh max-w-3xl px-4 sm:px-8">
      <header className="flex items-center justify-between border-b border-line py-4">
        <Link
          to="/dashboard"
          className="text-2xl font-extrabold tracking-tight"
        >
          NETLAB<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-4">
          <nav
            aria-label="Principal"
            className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] sm:static sm:gap-5 sm:border-0 sm:bg-transparent"
          >
            {links.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-4 py-2 text-sm sm:flex-row sm:px-0 ${isActive ? "font-bold underline decoration-accent decoration-2 underline-offset-4" : "text-muted"}`
                }
              >
                <Icon size={20} aria-hidden />
                {label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main
        ref={main}
        tabIndex={-1}
        className="outline-none pt-8 pb-28 sm:pb-12"
      >
        <Outlet />
      </main>
    </div>
  );
}
