import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Este middleware puede ser usado para manejar la autenticación,
  // redirecciones, o cualquier otra lógica que necesites ejecutar
  // antes de que se procese la solicitud
  return NextResponse.next()
}

// Configurar el middleware para que se ejecute en todas las rutas
export const config = {
  matcher: [
    /*
     * Coincide con todas las rutas de solicitud excepto:
     * 1. Todas las rutas que comienzan con /api (API routes)
     * 2. Todas las rutas que comienzan con /_next (Next.js internals)
     * 3. Todas las rutas estáticas (archivos)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
