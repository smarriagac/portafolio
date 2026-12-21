"use client";

import { getDictionary } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/use-locale";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { error } = getDictionary(useLocale());

  return (
    <div className="wrap flex flex-1 flex-col justify-center py-32">
      <h2 className="t-title">{error.title}</h2>
      <p className="t-body mt-6">{error.body}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-10 self-start bg-ink px-8 py-4 text-base font-semibold text-paper transition-colors hover:bg-accent"
      >
        {error.retry}
      </button>
    </div>
  );
}
