import type { Locale } from '../i18n/locales';
import * as en from './en';

const content = { en } satisfies Record<Locale, typeof en>;

/** Returns all page copy for a locale. */
export function getContent(locale: Locale = 'en') {
  return content[locale];
}

export type Content = typeof en;
