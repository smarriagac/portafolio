import { Archivo } from "next/font/google";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedPath, locales } from "@/i18n/config";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata = { title: "404" };

// There is no locale at this point (no route matched), so the page speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="es-CO" className={`${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <div className="wrap flex flex-1 flex-col justify-center py-32">
          <h1 className="t-display text-[clamp(6rem,28vw,24rem)]">404</h1>
          {locales.map((locale) => {
            const { notFound, meta } = getDictionary(locale);
            return (
              <div key={locale} lang={meta.htmlLang} className="mt-10">
                <h2 className="t-title">{notFound.title}</h2>
                <p className="t-body mt-4">{notFound.body}</p>
                {/* Plain anchor: this page renders outside the app's router tree. */}
                <a
                  href={localizedPath(locale)}
                  className="link mt-6 inline-block text-lg font-semibold"
                >
                  {notFound.home}
                </a>
              </div>
            );
          })}
        </div>
      </body>
    </html>
  );
}
