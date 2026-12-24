import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/site";
import { NovusLogo } from "@/components/marketing/NovusLogo";
import { buttonVariants } from "@/components/ui/buttonVariants";
import { cn } from "@/utils/cn";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header() {
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      onKeyDown={(event) => {
        if (mobileOpen && event.key === "Escape") {
          setMobileOpen(false);
          toggle.current?.focus();
        }
      }}
      className="sticky top-0 z-50 border-b border-border/60 bg-header-surface shadow-sm backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center" aria-label="Novus Intelligence — Inicio" onClick={() => setMobileOpen(false)}>
          <span className="dark rounded-lg bg-brand-plate p-1.5">
            <NovusLogo size={36} />
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.main.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-header-foreground"
                    : "text-header-muted hover:text-header-muted-hover",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="mx-auto mt-1 block h-0.5 w-6 rounded bg-gradient-brand" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeSwitcher />
          <Link to="/contact" className={buttonVariants({ size: "sm" })}>
            Agenda una demo
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-header-foreground lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          ref={toggle}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-border/60 bg-header-surface lg:hidden"
          aria-label="Menú móvil"
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {nav.main.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-md px-3 py-2 text-sm font-medium",
                      isActive
                        ? "bg-header-muted-bg text-header-foreground"
                        : "text-header-muted hover:bg-header-muted-bg hover:text-header-muted-hover",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="px-3 pt-3">
              <ThemeSwitcher variant="full" />
            </li>
            <li className="pt-2">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className={buttonVariants({ className: "w-full" })}
              >
                Agenda una demo
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
