import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpenCheck,
  House,
  Target,
  BookOpen,
  CalendarDays,
  ShieldCheck,
  Menu,
  X,
  HardDrive,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useStudy } from "@/hooks/use-study";
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-icon">
        <BookOpenCheck size={42} />
      </span>
      <span>
        Receita Federal
        <strong>
          2027<span className="brand-label">ESTUDOS</span>
        </strong>
      </span>
    </span>
  );
}
const nav = [
  { to: "/", label: "Início", Icon: House },
  { to: "/simulados", label: "Simulados", Icon: Target },
  { to: "/materiais", label: "Materiais", Icon: BookOpen },
  { to: "/plano", label: "Plano de estudos", Icon: CalendarDays },
] as const;
export function StudyShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const { ready, storageError } = useStudy();
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" aria-label="Receita Federal 2027 — Início">
            <Brand />
          </Link>
          <nav
            className={open ? "desktop-nav is-open" : "desktop-nav"}
            aria-label="Navegação principal"
          >
            {nav.map(({ to, label, Icon }) => (
              <Link
                key={to}
                to={to}
                className={path === to ? "nav-item active" : "nav-item"}
                onClick={() => setOpen(false)}
              >
                <Icon size={19} />
                {label}
              </Link>
            ))}
          </nav>
          <span className="no-login">
            <ShieldCheck size={15} /> Sem login. Sem complicação.
          </span>
          <button
            className="menu-button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {storageError && (
        <div role="alert" className="storage-warning">
          Seu navegador bloqueou o salvamento. Você pode estudar, mas o progresso será perdido ao
          fechar esta página.
        </div>
      )}
      <main>{children}</main>
      <footer className="site-footer">
        <div>
          <Brand />
          <p>Seu próximo capítulo começa com a preparação de hoje.</p>
        </div>
        <div className="footer-note">
          <span>
            <HardDrive size={15} />
            {ready ? "Progresso salvo neste navegador" : "Carregando seu progresso…"}
          </span>
          <p>Plataforma independente. Sem vínculo com a Receita Federal ou a FGV.</p>
          <p>© 2026 Receita Federal 2027 · Estudos</p>
        </div>
      </footer>
      <nav className="mobile-nav" aria-label="Navegação no celular">
        {nav.map(({ to, label, Icon }) => (
          <Link key={to} to={to} className={path === to ? "active" : ""}>
            <Icon size={21} />
            <span>{label === "Plano de estudos" ? "Plano" : label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
