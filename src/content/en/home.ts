export const home = {
  meta: {
    title: 'Fursa | Your first career opportunity starts here.',
    description:
      'Fursa is an AI-powered recruitment platform built for Bahrain, connecting fresh graduates with employers through intelligent CV analysis, job matching and transparent ranking.',
  },

  hero: {
    eyebrow: 'Smart CV analysis · Job matching · Transparent ranking',
    /** The title is shown as `title` followed by `titleAccent` in teal. */
    title: 'Your first career opportunity',
    titleAccent: 'starts here.',
    intro:
      'Fursa is an AI-powered recruitment platform built for Bahrain. We connect fresh graduates with employers by analysing CVs intelligently, matching candidates to suitable roles, and explaining every result clearly.',
    /** Example match card shown next to the hero text (illustration). */
    card: {
      label: 'Example: how Fursa explains a match',
      initial: 'N',
      role: 'Junior Frontend Developer',
      company: 'Tech company · Manama',
      score: 92,
      scoreLabel: 'Match',
      skills: [
        { name: 'React', has: true },
        { name: 'JavaScript', has: true },
        { name: 'Git', has: true },
        { name: 'Testing', has: false },
      ],
      missingLabel: 'Missing',
      breakdown: [
        { label: 'Skills', value: 95 },
        { label: 'CV relevance', value: 90 },
        { label: 'Education', value: 100 },
        { label: 'Job preferences', value: 80 },
        { label: 'Experience', value: 60 },
      ],
      reason: 'Strong React and JavaScript skills. Add testing to reach a full match.',
    },
  },

  why: {
    stats: [
      { value: 61, suffix: '%', text: 'of job seekers were ghosted after a job interview' },
      { value: 35, suffix: '%', text: 'of entry-level positions still require prior experience' },
    ],
    /** Shown as `closing` followed by `closingAccent` in teal. */
    closing: 'Fursa was created to',
    closingAccent: 'change this.',
  },

  features: {
    eyebrow: 'Key features',
    title: 'Analyse, match and explain, in one platform.',
    items: [
      {
        icon: 'cv',
        title: 'Smart CV Analysis',
        text: 'Our AI reads your CV and identifies your skills, education and experience in seconds.',
      },
      {
        icon: 'match',
        title: 'Intelligent Job Matching',
        text: 'Receive roles that genuinely fit your profile, not random listings.',
      },
      {
        icon: 'ranking',
        title: 'Transparent Ranking',
        text: 'Employers see ranked candidates together with clear reasons for each ranking.',
      },
      {
        icon: 'feedback',
        title: 'Actionable CV Feedback',
        text: 'Get practical suggestions to strengthen your CV before you apply.',
      },
    ],
  },

  sides: {
    eyebrow: 'How it works',
    title: 'One platform, two sides.',
    switchLabel: 'Show how Fursa works for',
    seekers: {
      id: 'seekers',
      tab: 'For job seekers',
      steps: [
        { title: 'Create your profile and upload your CV', text: 'Fursa reads your skills, education and experience automatically.' },
        { title: 'Get your top matches', text: 'Jobs and internships, each with a match score and a clear reason.' },
        { title: 'Improve your CV and apply', text: 'See the skills you are missing and strengthen your CV before you apply.' },
      ],
      link: { href: '/solutions/#job-seekers', label: 'Solutions for job seekers' },
    },
    employers: {
      id: 'employers',
      tab: 'For employers',
      steps: [
        { title: 'Post a job or internship', text: 'Mark the must-have skills and publish in minutes.' },
        { title: 'Get a ranked Top 10', text: 'Every applicant receives a match score with clear reasons.' },
        { title: 'Shortlist or reject in bulk', text: 'Act on many applicants in one click. The final decision stays with you.' },
      ],
      link: { href: '/solutions/#employers', label: 'Solutions for employers' },
    },
  },

  demoTeaser: {
    eyebrow: 'Demo',
    title: 'See Fursa in action.',
    text: 'This short video walks through the complete experience, from uploading a CV to receiving matched jobs and ranked candidates.',
    videoLabel: 'Fursa product demonstration',
  },

  closing: {
    title: 'Unlock your chance.',
    text: 'Whether you are seeking your first position or building your first team, Fursa makes hiring fair, transparent and efficient.',
    primary: { href: '/solutions/', label: 'Explore solutions' },
    secondary: { href: '/contact/', label: 'Contact us' },
  },
};
