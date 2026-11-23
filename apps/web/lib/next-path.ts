/**
 * Where to go after signing in (decided 2026-11-23): back to the page that asked for sign-in.
 * Only paths on this site are followed, so a link cannot send people to another website.
 */
export function afterSignIn(search: string): string {
  const next = new URLSearchParams(search).get('next');
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.includes('\\') || next.startsWith('/login')) return '/dashboard';
  return next;
}

/** The sign-in address that returns to the current page afterwards. */
export function signInFor(pathname: string, search: string): string {
  const here = pathname + search;
  return here === '/dashboard' || here === '/' ? '/login' : `/login?next=${encodeURIComponent(here)}`;
}
