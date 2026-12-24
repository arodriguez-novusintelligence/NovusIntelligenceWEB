import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { DIVISIONS } from "@/content/portfolio";
import { NovusLogo } from "@/components/marketing/NovusLogo";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-navy-deep">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            {/* Placa oscura fija del logotipo oficial (mismo tratamiento que la cabecera). */}
            <span className="dark inline-flex rounded-lg bg-brand-plate p-2">
              <NovusLogo size={40} />
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.taglineEs}. Diseñamos, implementamos y operamos soluciones basadas en IA,
              sistemas multiagente y automatización avanzada.
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {site.taglineEn}
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Servicios
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Soluciones
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/solutions?division=${d.id}`}
                    className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {d.name} · {d.tagline}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                  Catálogo completo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a href={`mailto:${site.email}`} className="break-all hover:text-foreground">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a href={site.phoneHref} className="hover:text-foreground">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>{site.city}</span>
              </li>
            </ul>
            <ul className="mt-6 space-y-2 text-sm">
              {nav.legal.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
          </p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
