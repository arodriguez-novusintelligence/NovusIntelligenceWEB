import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { advisor, summary } from "@/content/advisor";
import { campaign, track } from "@/services/attribution";
import { site } from "@/content/site";
import { DIVISIONS, productsByDivision, resolveProductId } from "@/content/portfolio";
import { submitContact } from "@/services/contact";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { PageHeader } from "@/components/sections/PageHeader";

interface ContactFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  solutionInterest: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  // Acepta IDs actuales y slugs históricos; un valor desconocido no preselecciona nada.
  const interestParam = resolveProductId(searchParams.get("interest") ?? "") ?? "";

  const { state } = useLocation();
  const source = campaign(searchParams.toString()).toString();
  const [share, setShare] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: summary(state?.advisor),
    solutionInterest: interestParam,
  });

  const update =
    (key: keyof ContactFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key as keyof FieldErrors]) {
        setErrors((prev) => ({ ...prev, [key]: undefined }));
      }
    };

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = "El nombre es obligatorio.";
    if (!form.email.trim()) next.email = "El email es obligatorio.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Ingresa un email válido.";
    }
    if (!form.message.trim()) next.message = "El mensaje es obligatorio.";
    return next;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (!accepted) {
      toast.error(advisor.required);
      return;
    }
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      toast.error("Revisa los campos marcados.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContact({
        name: form.name.trim(),
        company: form.company.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        message: form.message.trim() + (share && source ? "\n" + advisor.campaign + " · " + source : ""),
        solutionInterest: form.solutionInterest || undefined,
      });

      if (res.ok === true) {
        track("lead_confirmed", form.solutionInterest);
        setShare(false);
        setAccepted(false);
        toast.success(advisor.success);
        setDone(true);
        setErrors({});
        setForm({
          name: "",
          company: "",
          email: "",
          phone: "",
          message: "",
          solutionInterest: "",
        });
      } else {
        toast.error(advisor.error);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageMetaTags
        title="Contacto — Novus Intelligence Solutions"
        description="Hablemos sobre tu próximo proyecto de IA, automatización o integración cloud."
      />

      <PageHeader
        eyebrow="Contacto"
        title={
          <>
            Hablemos sobre tu <span className="text-primary">próximo proyecto</span>
          </>
        }
        intro="Cuéntanos tu reto. Respondemos en menos de 24 horas hábiles."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-10 lg:px-8">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-xl font-bold text-foreground">Datos de contacto</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <a href={`mailto:${site.email}`} className="break-all hover:text-foreground">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <a href={site.phoneHref} className="hover:text-foreground">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span className="text-foreground">{site.city}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display font-semibold text-foreground">Horario</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Lunes a viernes · 8:00 — 18:00 (COT)
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-accent p-6">
              <h3 className="font-display font-semibold text-accent-foreground">Partner principal</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Soluciones nativas sobre AWS, con soporte adicional para Azure y Google Cloud.
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8"
          >
            {done ? (
              <div className="flex flex-col items-center py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-success" aria-hidden />
                <h2 className="mt-4 font-display text-2xl font-bold text-foreground">¡Gracias!</h2>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  {advisor.success}
                </p>
                <Button className="mt-6" onClick={() => setDone(false)}>
                  Enviar otro
                </Button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      Nombre *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={update("name")}
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-foreground">
                      Empresa
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={update("company")}
                      autoComplete="organization"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={update("email")}
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-foreground">
                      Teléfono
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      autoComplete="tel"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="solutionInterest" className="text-foreground">
                      Solución de interés
                    </Label>
                    <Select
                      id="solutionInterest"
                      name="solutionInterest"
                      value={form.solutionInterest}
                      onChange={update("solutionInterest")}
                    >
                      <option value="">Selecciona una solución (opcional)</option>
                      {DIVISIONS.map((d) => (
                        <optgroup key={d.id} label={d.name}>
                          {productsByDivision(d.id).map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </Select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="message" className="text-foreground">
                      Mensaje *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Cuéntanos brevemente tu reto y objetivos."
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  {source && (
                    <label className="mb-3 flex items-start gap-2 text-sm text-foreground">
                      <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-primary" checked={share} onChange={(e) => setShare(e.target.checked)} />
                      <span className="break-all">{advisor.share} · {source}</span>
                    </label>
                  )}
                  <label className="mb-2 flex items-start gap-2 text-sm text-foreground">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                      required
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                    />
                    {advisor.consent}
                  </label>
                  Consulta nuestra{" "}
                  <Link to="/privacy" className="underline hover:text-foreground">
                    política de privacidad
                  </Link>{" "}
                  y el{" "}
                  <Link to="/data-treatment" className="underline hover:text-foreground">
                    tratamiento de datos
                  </Link>
                  .
                </div>
                <Button
                  type="submit"
                  className="mt-6 w-full"
                  disabled={submitting || !accepted}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar mensaje
                    </>
                  )}
                </Button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
