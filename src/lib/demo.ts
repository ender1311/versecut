/**
 * Public demo mode. When DEMO_MODE=true the app is fully usable with no login:
 * the auth middleware is skipped and server routes resolve a stub demo user
 * without ever calling WorkOS. Intentionally NOT gated behind NODE_ENV so it
 * works on the production Vercel demo deploy (which has no WorkOS env vars).
 */
export function isDemoMode(): boolean {
  return process.env.DEMO_MODE === 'true';
}

export const DEMO_USER = {
  id: 'demo-user',
  email: 'demo@versecut.app',
  firstName: 'Demo',
  lastName: 'User',
} as const;

/**
 * Resolve the user for server components the same way `withAuth()` does, but
 * short-circuit to the demo user in demo mode so WorkOS is never called.
 * Returns the same `{ user }` shape as `withAuth()` so call sites are identical.
 */
export async function demoAwareAuth(): Promise<{
  user: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  } | null;
}> {
  if (isDemoMode()) return { user: { ...DEMO_USER } };
  const { withAuth } = await import('@workos-inc/authkit-nextjs');
  const { user } = await withAuth();
  return { user: user ? { ...user } : null };
}
