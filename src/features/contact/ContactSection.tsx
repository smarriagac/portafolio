"use client";

import {
  useState,
  type HTMLAttributes,
  type FormEvent,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { FadeInView } from "@/components/animations/FadeInView";
import { Button } from "@/components/ui/Button";
import { socialLinks } from "@/config/site";

/* ── Types ──────────────────────────────────────────────── */

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success" }
  | { type: "error"; message: string };

/* ── Props ──────────────────────────────────────────────── */

export interface ContactSectionProps extends HTMLAttributes<HTMLElement> {}

/* ── Validation ─────────────────────────────────────────── */

function validateField(field: "name" | "email" | "message", value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      return trimmed.length === 0 ? "El nombre es requerido" : undefined;
    case "email":
      if (trimmed.length === 0) return "El email es requerido";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Email inválido";
      return undefined;
    case "message":
      if (trimmed.length === 0) return "El mensaje es requerido";
      if (trimmed.length < 10) return "El mensaje debe tener al menos 10 caracteres";
      return undefined;
  }
}

function validateForm(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};
  const nameErr = validateField("name", name);
  if (nameErr) errors.name = nameErr;
  const emailErr = validateField("email", email);
  if (emailErr) errors.email = emailErr;
  const msgErr = validateField("message", message);
  if (msgErr) errors.message = msgErr;
  return errors;
}

/* ── Component ──────────────────────────────────────────── */

export const ContactSection = forwardRef<HTMLElement, ContactSectionProps>(
  ({ className, ...props }, ref) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });
    const [rateLimited, setRateLimited] = useState(false);

    const handleBlur = (field: "name" | "email" | "message", value: string) => {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    };

    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
      const formErrors = validateForm(name, email, message);
      setErrors(formErrors);
      if (Object.keys(formErrors).length > 0) return;
      if (rateLimited) return;

      setStatus({ type: "loading" });

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        });

        if (res.ok) {
          setStatus({ type: "success" });
          setName(""); setEmail(""); setMessage(""); setErrors({});
          setRateLimited(true);
          setTimeout(() => { setRateLimited(false); setStatus({ type: "idle" }); }, 60000);
        } else {
          const data = await res.json();
          if (res.status === 429) {
            setRateLimited(true);
            setStatus({ type: "error", message: "Esperá un momento antes de enviar otro mensaje" });
            setTimeout(() => { setRateLimited(false); setStatus({ type: "idle" }); }, 60000);
          } else {
            setStatus({ type: "error", message: data.error ?? "Hubo un error, intentá de nuevo" });
          }
        }
      } catch {
        setStatus({ type: "error", message: "Hubo un error, intentá de nuevo" });
      }
    };

    return (
      <Section
        ref={ref}
        id="contacto"
        title="Contacto"
        subtitle="Trabajemos juntos"
        number="04"
        className={cn(className)}
        {...props}
      >
        <FadeInView>
          <div className="grid gap-14 md:grid-cols-5">
            {/* ── Form ──────────────────────────────────── */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 md:col-span-3"
              noValidate
              aria-label="Formulario de contacto"
            >
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-text-secondary/80">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => handleBlur("name", name)}
                  className={cn(
                    "w-full rounded-xl border bg-surface px-5 py-3.5 text-sm text-foreground outline-none transition-all",
                    "placeholder:text-text-secondary/30",
                    "focus:border-primary focus:ring-2 focus:ring-primary/15",
                    errors.name ? "border-red-400/60" : "border-border hover:border-text-secondary/20",
                  )}
                  placeholder="Tu nombre"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && <p id="name-error" className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-text-secondary/80">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur("email", email)}
                  className={cn(
                    "w-full rounded-xl border bg-surface px-5 py-3.5 text-sm text-foreground outline-none transition-all",
                    "placeholder:text-text-secondary/30",
                    "focus:border-primary focus:ring-2 focus:ring-primary/15",
                    errors.email ? "border-red-400/60" : "border-border hover:border-text-secondary/20",
                  )}
                  placeholder="tu@email.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <p id="email-error" className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-text-secondary/80">
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => handleBlur("message", message)}
                  className={cn(
                    "w-full resize-y rounded-xl border bg-surface px-5 py-3.5 text-sm text-foreground outline-none transition-all",
                    "placeholder:text-text-secondary/30",
                    "focus:border-primary focus:ring-2 focus:ring-primary/15",
                    errors.message ? "border-red-400/60" : "border-border hover:border-text-secondary/20",
                  )}
                  placeholder="Contame sobre tu proyecto..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <p id="message-error" className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                loading={status.type === "loading"}
                disabled={rateLimited}
                size="lg"
              >
                {status.type === "loading" ? "Enviando..." : "Enviar mensaje"}
              </Button>

              {status.type === "success" && (
                <p className="text-sm font-medium text-accent">¡Mensaje enviado! Gracias por contactarme.</p>
              )}
              {status.type === "error" && (
                <p className="text-sm font-medium text-red-400">{status.message}</p>
              )}
              {rateLimited && status.type === "idle" && (
                <p className="text-xs text-text-secondary/60">Esperá un momento antes de enviar otro mensaje.</p>
              )}
            </form>

            {/* ── Sidebar ─────────────────────────────────── */}
            <aside className="md:col-span-2 md:pt-0">
              <div className="sticky top-28 space-y-8">
                <div>
                  <h3 className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-text-secondary/50">
                    <span className="inline-block h-px w-6 bg-text-secondary/30" />
                    Redes
                  </h3>
                  <ul className="space-y-3">
                    {socialLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 text-sm text-text-secondary/60 transition-colors hover:text-text"
                        >
                          <span className="inline-block h-px w-4 bg-border transition-all duration-300 group-hover:w-8 group-hover:bg-text-secondary/40" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-surface-alt/30 p-6">
                  <p className="text-xs leading-relaxed text-text-secondary/60">
                    Preferís una reunión virtual? Escribime y coordinamos.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </FadeInView>
      </Section>
    );
  },
);

ContactSection.displayName = "ContactSection";
