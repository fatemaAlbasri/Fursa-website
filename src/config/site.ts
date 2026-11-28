/**
 * Central site configuration.
 *
 * PENDING VALUES
 * --------------
 * Every value typed `Pending` is still awaiting confirmation. While a value is
 * `null`, the website shows it with a "Coming soon" label and it is NOT
 * clickable. To go live, replace `null` with the real value — no other file
 * needs to change.
 */
export type Pending = string | null;

export const site = {
  name: 'Fursa',
  /** Production domain (used for canonical URLs, sitemap and social cards). */
  url: 'https://fursabh.com',
  defaultLocale: 'en',
  themeColor: '#0E2A47',

  /** Links into the Fursa recruitment platform (URL not yet confirmed). */
  platform: {
    findJobUrl: null as Pending,
    postJobUrl: null as Pending,
  },

  contact: {
    /** Official contact email. */
    email: 'info@fursabh.com' as Pending,
    /**
     * Formspree form endpoint, e.g. "https://formspree.io/f/xxxxxxx".
     * While null, the contact form is shown but cannot be submitted.
     */
    formspreeEndpoint: 'https://formspree.io/f/mppdeyav' as Pending,
  },

  /**
   * Demo video EMBED URL (e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID"
   * or "https://player.vimeo.com/video/VIDEO_ID").
   */
  demoVideoEmbedUrl: 'https://www.youtube-nocookie.com/embed/GsN4B-ThvLg' as Pending,

  /** LinkedIn profile URLs, keyed by team member id (see content/en/common.ts). */
  teamLinkedIn: {
    zainab: 'https://www.linkedin.com/in/zainab-almeshaimaa' as Pending,
    nawraa: 'https://www.linkedin.com/in/nawraa-ahmed-10a98a309' as Pending,
    fatema: 'https://www.linkedin.com/in/fatema-albasri5' as Pending,
  } satisfies Record<string, Pending>,
};

export type TeamMemberId = keyof typeof site.teamLinkedIn;
