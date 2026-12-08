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

const PRIVATE = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|::1$|fc|fd|fe80:|::ffff:(10|127|192\.168|172\.(1[6-9]|2\d|3[01]))\.)/i;

/**
 * The visitor's address (security review 2026-12-08). Cloudflare appends the real address to X-Forwarded-For and our
 * own hops (tunnel, web server) add private addresses after it, so the right-most public entry is the visitor.
 * Anything the visitor sends themselves sits to its left and is ignored; CF-Connecting-IP is not trusted.
 */
export function clientAddress(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  const chain = (Array.isArray(forwarded) ? forwarded.join(',') : (forwarded ?? '')).split(',').map((part) => part.trim()).filter(Boolean);
  for (let i = chain.length - 1; i >= 0; i--) if (!PRIVATE.test(chain[i]!)) return chain[i]!;
  return chain.at(-1) || req.socket.remoteAddress || 'unknown';
}

// Public survey answers (security review 2026-12-08): per network address and survey link, every answer counts.
// 60 a minute lets a whole class answer together on college Wi-Fi; 300 a day stops one address flooding a survey.
const SURVEY_ANSWERS = /^\/api\/v1\/public\/surveys\/([^/]+)\/answers$/;
const SURVEY_LIMITS = [
  { windowMs: 60_000, max: 60 },
  { windowMs: 24 * 60 * 60_000, max: 300 },
];
const surveyHits = new Map<string, number[]>();

export function surveyAnswerLimit(req: Request, res: Response, next: NextFunction) {
  const match = req.method === 'POST' ? SURVEY_ANSWERS.exec(req.path) : null;
  if (!match) return next();
  const key = `${match[1]}:${clientAddress(req)}`;
  const now = Date.now();
  const recent = (surveyHits.get(key) ?? []).filter((t) => now - t < SURVEY_LIMITS[1]!.windowMs);
  for (const limit of SURVEY_LIMITS) {
    if (recent.filter((t) => now - t < limit.windowMs).length >= limit.max) {
      res.status(429).json({ statusCode: 429, code: 'too_many_answers', message: 'Too many answers from this network. Please try again later.' });
      return;
    }
  }
  recent.push(now);
  surveyHits.set(key, recent);
  if (surveyHits.size > 10_000) for (const [k, v] of surveyHits) if (!v.some((t) => now - t < SURVEY_LIMITS[1]!.windowMs)) surveyHits.delete(k);
  next();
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
