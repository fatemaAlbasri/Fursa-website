export const features = {
  meta: {
    title: 'Product Features | Fursa',
    description:
      'AI CV parsing, transparent candidate ranking and a CV feedback engine, plus pricing for job seekers and employers in Bahrain.',
  },
  hero: {
    title: 'Product Features',
    lead: 'Fursa analyses, matches and explains, in one platform designed for the Bahraini market.',
  },
  jumpLabel: 'On this page',
  jump: [
    { href: '#benefits', label: 'Benefits' },
    { href: '#capabilities', label: 'Technical capabilities' },
    { href: '#audience', label: 'Target audience' },
    { href: '#edge', label: 'Competitive edge' },
    { href: '#pricing', label: 'Pricing' },
  ],

  benefits: {
    title: 'Benefits',
    seekers: {
      title: 'Benefits for job seekers',
      items: [
        'Faster and more targeted job search.',
        'Honest feedback that improves your CV.',
        'Fair consideration based on your skills, not only your experience.',
      ],
    },
    employers: {
      title: 'Benefits for employers',
      items: [
        'Significant savings in screening time.',
        'Confident decisions supported by clear explanations.',
        'Access to a pool of qualified Bahraini graduates.',
      ],
    },
  },

  capabilities: {
    title: 'Technical capabilities',
    parsing: {
      title: 'AI CV Parsing',
      text: 'Fursa reads PDF and Word CVs and uses advanced AI to extract your skills, education, languages and experience automatically.',
      inputs: ['PDF', 'Word'],
      outputs: ['Skills', 'Education', 'Languages', 'Experience'],
    },
    ranking: {
      title: 'Transparent Ranking',
      text: 'Each candidate receives a match score built from skills (60%), CV relevance (20%), education (10%), job preferences (5%) and experience (5%). Required skills count double, and the reasons behind every score are shown in plain language.',
    },
    feedback: {
      title: 'Feedback Engine',
      text: 'The system gives your CV a strength score, highlights weak sections, and proposes before-and-after rewrites that you can accept or dismiss. You can then download an improved version of your CV as a PDF.',
      /** Labels for the decorative illustration (terms taken from the text above). */
      illustration: {
        score: 'CV strength score',
        weak: 'Weak section',
        before: 'Before',
        after: 'After',
        accept: 'Accept',
        dismiss: 'Dismiss',
        pdf: 'PDF',
      },
    },
  },

  audience: {
    title: 'Target audience',
    text: 'Fursa is designed for fresh graduates in Bahrain seeking their first role, and for Bahraini small and medium-sized enterprises looking to hire efficiently.',
    groups: [
      { icon: 'graduation', label: 'Fresh graduates in Bahrain seeking their first role' },
      { icon: 'building', label: 'Bahraini small and medium-sized enterprises looking to hire efficiently' },
    ],
  },

  edge: {
    title: 'Our competitive edge',
    text: [
      'General job platforms such as LinkedIn and Bayt list vacancies but rarely explain why a candidate is or is not suitable. CV tools such as Jobscan help with CV optimisation but do not connect candidates to employers.',
      'Fursa combines both: it analyses, matches and explains, in one platform designed for the Bahraini market.',
    ],
    comparisonPending: 'Detailed comparison: Fursa vs LinkedIn vs Bayt vs Jobscan',
  },

  pricing: {
    title: 'Pricing',
    currency: 'BHD',
    seekers: {
      title: 'Job seekers',
      plans: [
        {
          name: 'Free',
          price: '0',
          period: '',
          features: ['Creating a profile', 'Uploading a CV', 'Receiving job matches', 'CV Optimizer strength score and a free preview of suggestions'],
          cta: 'findJob',
        },
        {
          name: 'CV Optimizer full report',
          price: '2.200',
          period: 'one-time',
          note: 'VAT included',
          features: ['The full CV Optimizer report'],
          cta: 'findJob',
        },
      ],
    },
    employers: {
      title: 'Employers',
      plans: [
        {
          name: 'Free',
          price: '0',
          period: '',
          features: ['One active job'],
          cta: 'postJob',
        },
        {
          name: 'Starter',
          price: '15',
          period: 'per month',
          features: ['Up to two active jobs', 'AI ranking', 'Match reasons', 'Bulk shortlist or reject'],
          cta: 'postJob',
        },
        {
          name: 'Growth',
          price: '35',
          period: 'per month',
          features: ['Unlimited active jobs', 'Everything in Starter', 'A hiring summary for each job'],
          cta: 'postJob',
        },
      ],
    },
  },
} as const;
