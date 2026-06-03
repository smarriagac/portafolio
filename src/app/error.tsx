"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <div className="mx-auto max-w-md px-4 text-center">
        <h2 className="mb-2 text-2xl font-bold text-text">
          Algo salió mal
        </h2>
        <p className="mb-8 text-text-secondary">
          Hubo un error al cargar esta página. Intentalo de nuevo más tarde.
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}
