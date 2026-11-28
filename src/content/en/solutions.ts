export const solutions = {
  meta: {
    title: 'Solutions | Fursa',
    description:
      'Fursa serves both sides of the hiring process: smart CV analysis, job matching and CV feedback for job seekers, and job posting with ranked candidates for SMEs.',
  },
  hero: {
    title: 'Solutions',
    lead: 'Fursa serves both sides of the hiring process.',
  },
  switchLabel: 'Choose who Fursa is for',
  seekers: {
    id: 'job-seekers',
    title: 'For job seekers',
    items: [
      {
        icon: 'cv',
        title: 'Smart CV Analysis',
        text: 'Upload your CV and receive a structured profile of your skills, education and experience.',
      },
      {
        icon: 'match',
        title: 'Job Matching',
        // `highlight` is rendered in bold inside the text.
        text: 'Our AI compares your profile with available roles and recommends the opportunities that suit you best. You are notified whenever a new job is a strong match of 80% or higher.',
        highlight: '80% or higher',
      },
      {
        icon: 'feedback',
        title: 'CV Feedback',
        text: 'Receive clear, practical guidance on how to improve your CV and increase your chances.',
      },
    ],
  },
  employers: {
    id: 'employers',
    title: 'For employers (SMEs)',
    items: [
      {
        icon: 'post',
        title: 'Job Posting',
        text: 'Publish a vacancy in minutes through a straightforward form.',
      },
      {
        icon: 'ranking',
        title: 'Ranked Candidates with Clear Reasons',
        text: 'On the Starter and Growth plans, every applicant is ranked and the platform explains why, so you can trust the result.',
        // Linked to the pricing section.
        link: { phrase: 'Starter and Growth plans', href: '/features/#pricing' },
      },
      {
        icon: 'clock',
        title: 'Easier Screening',
        text: 'Spend less time reading CVs and more time interviewing the right people.',
      },
    ],
  },
};
