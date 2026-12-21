"use client";

import {
  useState,
  type HTMLAttributes,
  type FormEvent,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils";
import { SplitHeading } from "@/components/motion";
import { socialLinks } from "@/config/site";
import { email as contactEmail } from "@/config/personal";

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

export type ContactSectionProps = HTMLAttributes<HTMLElement>;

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

    const field =
      "w-full border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-lg text-ink outline-none transition-colors placeholder:text-ink-soft/60 hover:border-ink focus:border-accent focus:ring-0";

    return (
      <section
        ref={ref}
        id="contacto"
        aria-labelledby="contacto-title"
        className={cn("pb-24 sm:pb-32", className)}
        {...props}
      >
        <div className="wrap">
          <SplitHeading
            id="contacto-title"
            className="text-[clamp(3.5rem,15vw,14rem)] leading-[0.9] font-extrabold tracking-tighter"
          >
            Hablemos.
          </SplitHeading>

          <a
            href={`mailto:${contactEmail}`}
            className="link mt-8 inline-block text-[clamp(1.25rem,3.4vw,3rem)] font-semibold tracking-tight"
          >
            {contactEmail}
          </a>

          <div className="mt-16 grid gap-16 border-t border-rule pt-12 md:grid-cols-12 md:gap-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Formulario de contacto"
              className="space-y-8 md:col-span-7"
            >
              <div>
                <label htmlFor="contact-name" className="t-label">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => handleBlur("name", name)}
                  className={field}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-2 text-sm font-semibold text-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="t-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur("email", email)}
                  className={field}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-2 text-sm font-semibold text-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="t-label">
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => handleBlur("message", message)}
                  className={cn(field, "resize-y")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-2 text-sm font-semibold text-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={status.type === "loading" || rateLimited}
                  className="bg-ink px-8 py-4 text-base font-semibold text-paper transition-colors hover:bg-accent disabled:opacity-50"
                >
                  {status.type === "loading" ? "Enviando…" : "Enviar mensaje"}
                </button>

                <p role="status" aria-live="polite" className="text-sm font-semibold">
                  {status.type === "success" && (
                    <span>Mensaje enviado. Te responderé pronto.</span>
                  )}
                  {status.type === "error" && (
                    <span className="text-error">{status.message}</span>
                  )}
                </p>
              </div>
            </form>

            <div className="md:col-span-4 md:col-start-9">
              <h3 className="t-label">Redes</h3>
              <ul className="mt-4 space-y-2 text-2xl font-semibold tracking-tight">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

ContactSection.displayName = "ContactSection";
