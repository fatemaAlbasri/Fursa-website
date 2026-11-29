export const solutions = {
  meta: {
    title: 'Solutions | Fursa',
    description:
      'Fursa serves both sides of the hiring process: smart CV analysis, job matching and CV feedback for job seekers, and job posting, ranked candidates and application tracking for SMEs.',
  },
  hero: {
    eyebrow: 'SOLUTIONS',
    title: 'Solutions',
    lead: 'Fursa serves both sides of the hiring process: graduates looking for their first role, and SMEs building their first teams.',
  },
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
        text: 'Our AI compares your profile with available roles and recommends the opportunities that suit you best, showing the skills you are still missing for each one. You are notified whenever a new job is a strong match of 80% or higher.',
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
        icon: 'check',
        title: 'Application Tracking',
        text: 'Move every applicant through clear stages, from Applied to Shortlisted, Interview, and Accepted or Rejected, so you always know where each candidate stands.',
      },
    ],
  },
};
