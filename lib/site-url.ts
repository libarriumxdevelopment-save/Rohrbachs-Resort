const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelProductionUrl =
  process.env.VERCEL_ENV === 'production' && productionHost
    ? `https://${productionHost}`
    : undefined;

const publicUrl = configuredUrl || vercelProductionUrl;

export const siteUrl = publicUrl ? new URL(publicUrl).origin : undefined;

export function siteUrlFor(path: string) {
  return siteUrl ? new URL(path, siteUrl).toString() : undefined;
}
