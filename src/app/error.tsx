"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="wrap flex flex-1 flex-col justify-center py-32">
      <h2 className="t-title">Algo salió mal</h2>
      <p className="t-body mt-6">
        Hubo un error al cargar esta página. Intentalo de nuevo más tarde.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-10 self-start bg-ink px-8 py-4 text-base font-semibold text-paper transition-colors hover:bg-accent"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
