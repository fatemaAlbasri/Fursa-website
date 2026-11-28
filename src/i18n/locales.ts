/**
 * Locale registry. English is the only launch language.
 *
 * To add Arabic later:
 *  1. Add `ar: { htmlLang: 'ar', dir: 'rtl', label: 'العربية' }` below.
 *  2. Create `src/content/ar/` mirroring `src/content/en/` and register it in
 *     `src/content/index.ts`.
 *  3. Add the Arabic font subset in BaseLayout and render pages under /ar/.
 * Layout and CSS already use logical (start/end) properties and the `dir`
 * attribute, so components mirror automatically.
 */
export const locales = {
  en: { htmlLang: 'en', dir: 'ltr', label: 'English' },
} as const;

export type Locale = keyof typeof locales;
