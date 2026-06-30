import { withAuth } from '@workos-inc/authkit-nextjs';
import { isDemoMode, DEMO_USER } from '@/lib/demo';

export interface CurrentUser {
  id: string;
  email: string;
}

/**
 * Resolve the signed-in WorkOS user for server routes. In local dev with the
 * auth bypass on, returns a stand-in user so the library works without sign-in.
 * In public demo mode, returns the demo user without ever calling WorkOS.
 */
export async function currentUser(): Promise<CurrentUser | null> {
  if (isDemoMode()) return { id: DEMO_USER.id, email: DEMO_USER.email };
  const { user } = await withAuth();
  if (user) return { id: user.id, email: user.email };
  const bypass =
    process.env.NODE_ENV !== 'production' && process.env.DISABLE_AUTH === 'true';
  return bypass ? { id: 'dev-user', email: 'dev@local' } : null;
}
