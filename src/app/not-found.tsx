import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex flex-1 flex-col justify-center py-32">
      <h1 className="t-display text-[clamp(6rem,28vw,24rem)]">404</h1>
      <h2 className="t-title mt-6">Página no encontrada</h2>
      <p className="t-body mt-6">La página que buscás no existe o fue movida.</p>
      <Link href="/" className="link mt-10 self-start text-lg font-semibold">
        Volver al inicio
      </Link>
    </div>
  );
}
