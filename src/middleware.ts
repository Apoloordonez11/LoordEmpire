import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * NOTE: This is a placeholder for a robust server-side authentication middleware.
 * A full implementation would require using Firebase Admin SDK on the server-side
 * (e.g., in an API route or server action) to create a session cookie after login.
 * The middleware would then verify this cookie to protect routes.
 *
 * For this boilerplate, authentication and role-based routing are handled on the client-side.
 * See `src/components/auth-provider.tsx` for auth state management and `src/hooks/use-auth-redirect.ts`
 * for routing logic.
 *
 * The `matcher` is configured to run on all pages except for API routes and static assets.
 */
export function middleware(request: NextRequest) {
  // For this implementation, we will allow all requests and handle auth on the client-side.
  // In a production setup with server-side session cookies, you would implement
  // your protection logic here.
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
