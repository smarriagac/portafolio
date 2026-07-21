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
import { socialLinks } from "@/config/site";
import { Card3DTilt } from "@/components/3d/Card3DTilt";
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react";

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

export interface ContactSectionProps extends HTMLAttributes<HTMLElement> {}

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

    return (
      <Section
        ref={ref}
        id="contacto"
        title="Contacto"
        subtitle="Trabajemos juntos"
        number="04"
        className={cn("relative z-10", className)}
        {...props}
      >
        <FadeInView>
          <div className="grid gap-10 md:grid-cols-5">
            {/* Contact Form Card */}
            <div className="md:col-span-3">
              <Card3DTilt maxTilt={5} scale={1.01} glare={true}>
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-border bg-surface-alt/90 p-8 backdrop-blur-xl space-y-6 shadow-md"
                  noValidate
                  aria-label="Formulario de contacto"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="h-5 w-5 text-primary" />
                    <h3 className="font-heading text-lg font-bold text-text">Enviame un mensaje</h3>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-xs font-mono uppercase tracking-wider font-bold text-text-secondary">
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={() => handleBlur("name", name)}
                      className={cn(
                        "w-full rounded-xl border bg-surface px-5 py-3.5 text-sm text-text outline-none transition-all font-medium",
                        "placeholder:text-text-secondary/50",
                        "focus:border-primary focus:ring-2 focus:ring-primary/20",
                        errors.name ? "border-red-500/60" : "border-border hover:border-text-secondary/30"
                      )}
                      placeholder="Tu nombre completo"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-xs font-mono uppercase tracking-wider font-bold text-text-secondary">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => handleBlur("email", email)}
                      className={cn(
                        "w-full rounded-xl border bg-surface px-5 py-3.5 text-sm text-text outline-none transition-all font-medium",
                        "placeholder:text-text-secondary/50",
                        "focus:border-primary focus:ring-2 focus:ring-primary/20",
                        errors.email ? "border-red-500/60" : "border-border hover:border-text-secondary/30"
                      )}
                      placeholder="tu@email.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-xs font-mono uppercase tracking-wider font-bold text-text-secondary">
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onBlur={() => handleBlur("message", message)}
                      className={cn(
                        "w-full resize-y rounded-xl border bg-surface px-5 py-3.5 text-sm text-text outline-none transition-all font-medium",
                        "placeholder:text-text-secondary/50",
                        "focus:border-primary focus:ring-2 focus:ring-primary/20",
                        errors.message ? "border-red-500/60" : "border-border hover:border-text-secondary/30"
                      )}
                      placeholder="Contame detalles sobre tu proyecto o idea..."
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status.type === "loading" || rateLimited}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover py-4 text-sm font-bold text-white transition-all duration-300 shadow-md disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    {status.type === "loading" ? "Enviando mensaje..." : "Enviar Mensaje Directo"}
                  </button>

                  {status.type === "success" && (
                    <div className="flex items-center gap-2 text-sm font-bold text-accent">
                      <CheckCircle className="h-4 w-4" />
                      ¡Mensaje enviado con éxito! Te responderé muy pronto.
                    </div>
                  )}
                  {status.type === "error" && (
                    <div className="flex items-center gap-2 text-sm font-bold text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      {status.message}
                    </div>
                  )}
                </form>
              </Card3DTilt>
            </div>

            {/* Sidebar / Social Networks */}
            <aside className="md:col-span-2 flex flex-col justify-between space-y-6">
              <Card3DTilt maxTilt={5} scale={1.01} glare={true} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-surface-alt/90 p-8 backdrop-blur-xl flex flex-col justify-between shadow-md">
                  <div>
                    <h3 className="mb-6 text-xs font-mono uppercase tracking-widest font-bold text-primary">
                      Redes & Conexión
                    </h3>
                    <ul className="space-y-4">
                      {socialLinks.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-xl border border-border bg-surface p-4 text-sm font-bold text-text transition-all hover:border-primary/50 hover:bg-primary/10"
                          >
                            <span>{link.label}</span>
                            <span className="text-primary transition-transform group-hover:translate-x-1">→</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 rounded-xl border border-accent/30 bg-accent/10 p-5">
                    <p className="text-xs leading-relaxed font-semibold text-accent">
                      💡 <strong>¿Buscás desarrollo ágil en Flutter?</strong> Estoy disponible para proyectos de alto impacto, automatización e innovación tecnológica.
                    </p>
                  </div>
                </div>
              </Card3DTilt>
            </aside>
          </div>
        </FadeInView>
      </Section>
    );
  }
);

ContactSection.displayName = "ContactSection";
