/**
 * The site's public address, used to build full links in share previews.
 *
 * Order: SITE_URL (set in Vercel), then Vercel's own production domain,
 * then localhost for local development. Changing domains is a Vercel
 * setting, not a code change.
 */
export function getSiteUrl(
  env: Record<string, string | undefined> = process.env,
): URL {
  if (env.SITE_URL) return new URL(env.SITE_URL);
  if (env.VERCEL_PROJECT_PRODUCTION_URL) {
    // Vercel gives the domain without "https://".
    return new URL(`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  return new URL("http://localhost:3000");
}
