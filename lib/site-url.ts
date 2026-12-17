const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelProductionUrl =
  process.env.VERCEL_ENV === 'production' && productionHost
    ? `https://${productionHost}`
    : undefined;

function publicOrigin(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.hostname === 'your-resort-domain.com') {
      return undefined;
    }
    return url.origin;
  } catch {
    return undefined;
  }
}

export const siteUrl = publicOrigin(configuredUrl) ?? publicOrigin(vercelProductionUrl);

export function siteUrlFor(path: string) {
  return siteUrl ? new URL(path, siteUrl).toString() : undefined;
}
