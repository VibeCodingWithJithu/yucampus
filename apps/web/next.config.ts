import type { NextConfig } from 'next';

const API_TARGET = process.env.API_PROXY_TARGET ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  // Lets a second copy (e.g. automated browser tests) run next to your own `pnpm dev`.
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  // @yucampus/ui ships TypeScript source; Next compiles it with the app.
  transpilePackages: ['@yucampus/ui'],
  poweredByHeader: false,

  // Basic browser protections on every page (QA 2026-11-23): no framing by other sites, no type guessing.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
          // Browsers then refuse plain HTTP for a year (security review 2026-12-08). Only the live site is HTTPS.
          ...(process.env.NODE_ENV === 'production' ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : []),
        ],
      },
    ];
  },

  // admin.<domain> is the team panel: its bare address opens the panel.
  async redirects() {
    return [{ source: '/', has: [{ type: 'host', value: 'admin\\..+' }], destination: '/admin', permanent: false }];
  },

  async rewrites() {
    return {
      // yucampus.<domain> is the product page (decided 2026-11-17); before the app's own / which goes to sign-in.
      beforeFiles: [{ source: '/', has: [{ type: 'host', value: 'yucampus\\..+' }], destination: '/welcome' }],
      // The browser talks to /api/v1 on the web origin and Next forwards it to the API. Same origin means the
      // httpOnly refresh cookie just works on every college subdomain, with no cross-site cookie rules to fight.
      afterFiles: [{ source: '/api/v1/:path*', destination: `${API_TARGET}/api/v1/:path*` }],
      fallback: [],
    };
  },
};

export default nextConfig;
