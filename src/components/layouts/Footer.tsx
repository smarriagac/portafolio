"use client";

import { name } from "@/config/personal";
import { socialLinks } from "@/config/site";
import { ArrowUp, Sparkles, Code2, Globe, MessageSquare } from "lucide-react";

const socialIconMap: Record<string, React.ReactNode> = {
  GitHub: <Code2 className="h-4 w-4" />,
  LinkedIn: <Globe className="h-4 w-4" />,
  Twitter: <MessageSquare className="h-4 w-4" />,
};

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row">
        {/* Brand */}
        <div className="flex flex-col items-center gap-2 md:items-start">
          <div className="flex items-center gap-2 font-heading text-lg font-bold text-white">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>
              SM<span className="text-primary">.dev</span>
            </span>
          </div>
          <p className="text-xs text-text-secondary">
            &copy; {year} {name}. Desarrollado con 3D & Next.js.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-text-secondary transition-all hover:border-primary/50 hover:bg-primary/20 hover:text-white"
            >
              {socialIconMap[link.label] || <Code2 className="h-4 w-4" />}
            </a>
          ))}
        </div>

        {/* Back to top */}
        <button
          type="button"
          onClick={handleBackToTop}
          className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-mono text-text-secondary transition-all hover:border-primary/50 hover:bg-primary/20 hover:text-white"
        >
          <span>Volver Arriba</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
