import { defaultLocale, type Locale } from '../i18n/config';

/** Prefixes a site-relative path with the configured `base` (works for user sites and project sites). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** URL of the home page for a locale: "/" for the default one, "/es/" for the others. */
export function localeHome(locale: Locale): string {
  return withBase(locale === defaultLocale ? '/' : `/${locale}/`);
}
