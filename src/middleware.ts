import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const sectionPaths = [
  "/proyectos",
  "/habilidades",
  "/experiencia",
  "/testimonios",
  "/contacto",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (sectionPaths.includes(pathname)) {
    return NextResponse.rewrite(new URL("/", request.url));
  }

  return NextResponse.next();
}
