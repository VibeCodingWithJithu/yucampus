import type { NextFunction, Request, Response } from 'express';

/**
 * Limits failed sign-in style requests per network address (decided 2026-11-23): 20 a minute for college sign-in,
 * mobile codes and password links, 10 for the team panel. Only refused attempts count: a whole campus often shares
 * one address, and its successful sign-ins at 9 am must not lock everyone out. Works on top of the lock after 5
 * wrong passwords, which protects one account; this stops one address trying many accounts. Kept in memory: one
 * API process serves the pilot, and a restart simply starts the count again.
 */
const LIMITS: { pattern: RegExp; max: number }[] = [
  { pattern: /^\/api\/v1\/platform\/auth\/(login|mfa|password\/set)$/, max: 10 },
  { pattern: /^\/api\/v1\/auth\/(login|otp\/request|otp\/verify|password\/forgot|password\/set|sso\/finish)$/, max: 20 },
];
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

/** The visitor's address: Cloudflare's header first (the tunnel), then the proxy chain, then the socket. */
export function clientAddress(req: Request): string {
  const cf = req.headers['cf-connecting-ip'];
  if (typeof cf === 'string' && cf) return cf;
  const forwarded = req.headers['x-forwarded-for'];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim();
  return first || req.socket.remoteAddress || 'unknown';
}

export function signInRateLimit(req: Request, res: Response, next: NextFunction) {
  if (req.method !== 'POST') return next();
  const rule = LIMITS.find((l) => l.pattern.test(req.path));
  if (!rule) return next();
  const key = `${rule.max}:${clientAddress(req)}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= rule.max) {
    res.setHeader('Retry-After', String(Math.ceil((WINDOW_MS - (now - recent[0]!)) / 1000)));
    res.status(429).json({ statusCode: 429, code: 'too_many_attempts', message: 'Too many attempts from your network. Wait a minute and try again.' });
    return;
  }
  hits.set(key, recent);
  res.on('finish', () => {
    if (res.statusCode < 400 || res.statusCode === 429) return;
    const list = hits.get(key) ?? [];
    list.push(Date.now());
    hits.set(key, list);
  });
  // Keep the map small: drop addresses with no recent requests now and then.
  if (hits.size > 10_000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  next();
}

/** Plain security headers for API answers (the web app sets its own). */
export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
}
