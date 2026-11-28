import type { TeamMemberId } from '../../config/site';

export const common = {
  brandLine: 'Unlock your chance.',
  skipLink: 'Skip to main content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  homeLinkLabel: 'Fursa home',
  pendingLabel: 'Coming soon',

  nav: [
    { href: '/', label: 'Home' },
    { href: '/about/', label: 'About Us' },
    { href: '/solutions/', label: 'Solutions' },
    { href: '/features/', label: 'Features' },
    { href: '/demo/', label: 'Demo' },
  ],
  contactNav: { href: '/contact/', label: 'Contact Us' },

  cta: {
    findJob: 'Find a Job',
    postJob: 'Post a Job',
    explore: 'Explore Fursa',
    watchDemo: 'Watch Demo',
  },

  footer: {
    pagesHeading: 'Pages',
    contactHeading: 'Contact',
    emailLabel: 'Email',
    linkedInHeading: 'LinkedIn',
    copyright: '© 2026 Fursa. All rights reserved.',
    university: {
      name: 'University of Bahrain',
      college: 'College of Information Technology',
      department: 'Department of Computer Science',
      logoAlt: 'University of Bahrain logo',
    },
  },

  team: [
    {
      id: 'zainab',
      name: 'Zainab Mohammed',
      initials: 'ZM',
      role: 'Frontend Developer',
      bio: 'Designs and builds the Fursa interface so that every user journey is simple and intuitive.',
    },
    {
      id: 'nawraa',
      name: 'Nawraa Abdulhadi',
      initials: 'NA',
      role: 'Frontend Developer',
      bio: 'Crafts the user experience and visual identity that make Fursa clear and easy to use.',
    },
    {
      id: 'fatema',
      name: 'Fatema Albasri',
      initials: 'FA',
      role: 'Backend Developer',
      bio: "Builds the systems and data infrastructure that power Fursa's matching and ranking.",
    },
  ] satisfies { id: TeamMemberId; name: string; initials: string; role: string; bio: string }[],

  /** Match-score weights (approved PDF, section 4). Must total 100. */
  ranking: {
    title: 'Transparent Ranking',
    intro: 'Each candidate receives a match score built from:',
    weights: [
      { label: 'Skills', value: 60 },
      { label: 'CV relevance', value: 20 },
      { label: 'Education', value: 10 },
      { label: 'Job preferences', value: 5 },
      { label: 'Experience', value: 5 },
    ],
    note: 'Required skills count double.',
  },
};
