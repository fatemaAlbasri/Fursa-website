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
    text: 'Fursa is designed for fresh graduates and students in Bahrain looking for their first job or internship (0–2 years of experience), and for Bahraini small and medium-sized enterprises looking to hire efficiently.',
    groups: [
      { icon: 'graduation', label: 'Fresh graduates and students seeking their first job or internship' },
      { icon: 'building', label: 'Bahraini small and medium-sized enterprises looking to hire efficiently' },
    ],
  },

  edge: {
    title: 'Our competitive edge',
    text: [
      'General job platforms such as LinkedIn and Bayt list vacancies but rarely explain why a candidate is or is not suitable. Applicant tracking systems such as Workable organise hiring but are costly for small teams and often rely on strict keyword filters. CV tools such as Jobscan help with CV optimisation but do not connect candidates to employers.',
      'Fursa brings all of this together: it analyses, matches and explains, in one platform designed for the Bahraini market.',
    ],
    comparison: {
      title: 'What only Fursa brings together',
      othersLabel: 'Elsewhere',
      items: [
        { label: 'Built for entry-level jobs and internships in Bahrain', others: 'Job boards and ATS tools serve every level and market.' },
        { label: 'Match score with clear reasons', others: 'CV tools such as Jobscan only check keywords against a job.' },
        { label: 'Shows the skills you are missing for each job', others: 'CV tools show missing keywords, not missing skills.' },
        { label: 'Honest CV feedback that never adds fake experience', others: 'Some CV tools push users towards keyword stuffing.' },
        { label: 'Applicant tracking and ranking for employers', others: 'ATS tools such as Workable do this, at monthly costs built for large teams.' },
        { label: 'Jobs, tracking and CV feedback in one place', others: 'Spread across job boards, ATS tools, CV tools and Instagram.' },
      ],
    },
  },

  pricing: {
    title: 'Pricing',
    intro: 'Free for job seekers, with an optional advanced CV optimizer. Companies start free and upgrade for AI ranking.',
    currency: 'BHD',
    // Matches the plans in the Fursa app (Signup.jsx PLANS). Each feature is [text, included].
    seekers: {
      title: 'Job seekers',
      plans: [
        {
          name: 'Free',
          tagline: 'Everything you need to start',
          price: '0',
          period: '',
          features: [
            ['Creating a profile', true],
            ['Uploading a CV', true],
            ['Receiving job matches', true],
            ['CV strength score and one free suggestion', true],
          ],
        },
        {
          name: 'CV Optimizer full report',
          tagline: 'Pay once per CV',
          price: '2.200',
          period: 'one-time',
          note: 'VAT included',
          features: [
            ['Everything in Free', true],
            ['All CV suggestions', true],
            ['The full feedback report', true],
            ['Before-and-after rewrites you can accept or dismiss', true],
            ['Download your improved CV as a PDF', true],
          ],
        },
      ],
    },
    employers: {
      title: 'Employers',
      plans: [
        {
          name: 'Free',
          tagline: 'Try Fursa with one job',
          price: '0',
          period: 'per month',
          features: [
            ['1 active job', true],
            ['Basic job listing', true],
            ['Applicants sorted by date', true],
            ['AI ranking & Top 10', false],
            ['Bulk shortlist / reject', false],
          ],
        },
        {
          name: 'Starter',
          tagline: 'For small teams hiring 1–2 roles',
          price: '15',
          period: 'per month',
          note: '+ 10% VAT',
          features: [
            ['Up to 2 active jobs', true],
            ['AI ranking & Top 10', true],
            ['Match reasons for every applicant', true],
            ['Bulk shortlist / reject', true],
            ['Unlimited jobs', false],
          ],
        },
        {
          name: 'Growth',
          tagline: 'For companies hiring often',
          price: '25',
          period: 'per month',
          note: '+ 10% VAT',
          features: [
            ['Unlimited active jobs', true],
            ['AI ranking & Top 10', true],
            ['Match reasons for every applicant', true],
            ['Bulk shortlist / reject', true],
            ['Hiring summary per job', true],
          ],
        },
      ],
    },
  },
} as const;
