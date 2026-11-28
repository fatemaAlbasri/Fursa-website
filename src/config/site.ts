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
    /** Official contact email, e.g. once the mailbox is created. */
    email: null as Pending,
    /**
     * Formspree form endpoint, e.g. "https://formspree.io/f/xxxxxxx".
     * While null, the contact form is shown but cannot be submitted.
     */
    formspreeEndpoint: null as Pending,
  },

  /**
   * Demo video EMBED URL (e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID"
   * or "https://player.vimeo.com/video/VIDEO_ID").
   */
  demoVideoEmbedUrl: null as Pending,

  /** LinkedIn profile URLs, keyed by team member id (see content/en/common.ts). */
  teamLinkedIn: {
    zainab: null as Pending,
    nawraa: null as Pending,
    fatema: null as Pending,
  } satisfies Record<string, Pending>,
};

export type TeamMemberId = keyof typeof site.teamLinkedIn;
