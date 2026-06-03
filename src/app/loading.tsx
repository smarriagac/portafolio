export default function Loading() {
  return (
    <div
      data-testid="loading"
      role="status"
      aria-label="Cargando contenido"
      className="flex flex-1 items-center justify-center py-24"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-primary" />
        <p className="text-sm text-text-secondary">Cargando...</p>
      </div>
    </div>
  );
}
