export default function Loading() {
  return (
    <div
      data-testid="loading"
      role="status"
      aria-label="Cargando contenido"
      className="wrap flex flex-1 items-center py-32"
    >
      <p className="t-label">Cargando…</p>
    </div>
  );
}
