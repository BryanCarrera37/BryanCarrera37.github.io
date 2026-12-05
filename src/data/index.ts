import type { Locale } from '../i18n/config';
import { en } from './en';
import { es } from './es';
import type { SiteContent } from './types';

const content: Record<Locale, SiteContent> = { en, es };

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}
