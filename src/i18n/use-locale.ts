"use client";

import { useParams } from "next/navigation";
import { defaultLocale, hasLocale, type Locale } from "./config";

/** Locale of the current route, for client components that cannot receive route params. */
export function useLocale(): Locale {
  const { lang } = useParams<{ lang?: string }>();
  return lang && hasLocale(lang) ? lang : defaultLocale;
}
