import { NextResponse, type NextRequest } from "next/server";

/*
  Español en la raíz, inglés bajo /en. Las rutas sin prefijo se reescriben
  a /es (las páginas se generan como /es/... y /en/...); /es/... redirige a
  la versión sin prefijo para que cada página tenga una sola URL.
*/
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/es" || pathname.startsWith("/es/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/es${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Todo menos los internos de Next y los archivos estáticos (con extensión).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
