/**
 * "Sito in costruzione" mode — like WordPress maintenance mode, for a static site.
 *
 * Netlify environment variables (Site configuration → Environment variables,
 * scope must include "Edge Functions"):
 *   COMING_SOON     "true" to show the under-construction page to visitors.
 *                   Any other value (or unset) → the site is public.
 *   PREVIEW_SECRET  Long random string. Open https://<site>/?anteprima=<secret> once:
 *                   a 30-day cookie lets that browser see the real site.
 *                   ?anteprima=esci removes the cookie (to see what visitors see).
 *
 * Changing these variables needs a new deploy (Deploys → Trigger deploy).
 */
import type { Config, Context } from '@netlify/edge-functions';

const COOKIE = 'anteprima';
const PARAM = 'anteprima';
const COMING_SOON_PATH = '/in-costruzione/';
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const STUDIO_URL = 'https://alessandrodini.sanity.studio/';
/** "/admin" written in any case ("/Admin", "/ADMIN/"…), possibly with trailing spaces. */
const ADMIN_PATH = /^\/admin(\/.*)?$/i;

/**
 * Responses created here do not get the [[headers]] of netlify.toml, so the same
 * security headers are set explicitly. Keep in sync with netlify.toml.
 */
const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': "frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
};

function withSecurityHeaders(headers: Headers): Headers {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return headers;
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function redirectWithoutParam(url: URL, cookie: string): Response {
  url.searchParams.delete(PARAM);
  return new Response(null, {
    status: 302,
    headers: withSecurityHeaders(
      new Headers({ Location: `${url.pathname}${url.search}`, 'Set-Cookie': cookie, 'Cache-Control': 'no-store' }),
    ),
  });
}

export default async function comingSoon(request: Request, context: Context): Promise<Response | void> {
  const url = new URL(request.url);

  // netlify.toml sends "/admin" to the Studio, but its redirects are case-sensitive:
  // a browser that types "/Admin" would get the 404 page. Catch every other spelling here.
  if (ADMIN_PATH.test(url.pathname.replace(/(%20|\s)+$/, ''))) {
    return new Response(null, {
      status: 302,
      headers: withSecurityHeaders(new Headers({ Location: STUDIO_URL, 'Cache-Control': 'no-store' })),
    });
  }

  if (Netlify.env.get('COMING_SOON') !== 'true') return; // public: serve the site normally

  const secret = Netlify.env.get('PREVIEW_SECRET') ?? '';
  const token = secret.length >= 16 ? await sha256(secret) : null;
  const param = url.searchParams.get(PARAM);

  // Unlock / lock this browser.
  if (token && param === secret) {
    return redirectWithoutParam(url, `${COOKIE}=${token}; Path=/; Max-Age=${THIRTY_DAYS}; HttpOnly; Secure; SameSite=Lax`);
  }
  if (param === 'esci') {
    return redirectWithoutParam(url, `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
  }

  // Robots must not crawl anything while the site is under construction.
  if (url.pathname === '/robots.txt') {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: withSecurityHeaders(
        new Headers({ 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }),
      ),
    });
  }

  // Unlocked browser: hand the request back to Netlify untouched. (Waiting for the page
  // with context.next() made this function fail whenever an on-demand page was slow.)
  // Search engines never get here: they have no cookie and robots.txt disallows all.
  if (token && context.cookies.get(COOKIE) === token) return;

  // Everyone else: the under-construction page, with "temporarily unavailable" status.
  const headers = withSecurityHeaders(new Headers({ 'Content-Type': 'text/html; charset=utf-8' }));
  headers.set('Retry-After', '86400');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('Cache-Control', 'no-store');
  try {
    const page = await fetch(new URL(COMING_SOON_PATH, url));
    if (page.ok) return new Response(page.body, { status: 503, headers });
  } catch {
    // fall through to the minimal page
  }
  return new Response(FALLBACK_PAGE, { status: 503, headers });
}

/** Shown if the under-construction page itself cannot be loaded. */
const FALLBACK_PAGE =
  '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>Alessandro Dini — sito in costruzione</title>' +
  '<body style="font-family:system-ui,sans-serif;background:#FFFAEE;color:#2A2D24;display:grid;place-items:center;min-height:100vh;margin:0">' +
  '<p>Il sito è in costruzione. Torna a trovarci presto!</p></body></html>';

export const config: Config = {
  path: '/*',
  excludedPath: [
    // Assets the under-construction page needs, and the page itself.
    '/_astro/*',
    '/favicon.svg',
    '/apple-touch-icon.png',
    COMING_SOON_PATH,
    // Studio preview: protected by its own signed cookie (web/src/middleware.ts).
    '/anteprima/*',
    '/api/*',
    // Netlify form used by the Studio's "Aggiorna il sito" button.
    '/richiesta-aggiornamento/',
    // Redirect to the Studio.
    '/admin',
    '/admin/*',
  ],
};
