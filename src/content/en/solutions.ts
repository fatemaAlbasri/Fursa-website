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
  switchLabel: 'Choose who Fursa is for',
  // `highlight` is rendered in bold inside the text; `link` turns a phrase into a link.
  seekers: {
    id: 'job-seekers',
    title: 'For job seekers',
    tab: 'For job seekers',
    items: [
      {
        title: 'Smart CV Analysis',
        text: 'Upload your CV and receive a structured profile of your skills, education and experience.',
      },
      {
        title: 'Job Matching',
        text: 'Our AI recommends the jobs and internships that suit you best, shows the skills you are still missing, and notifies you of every new match of 80% or higher.',
        highlight: '80% or higher',
      },
      {
        title: 'CV Feedback',
        text: 'Clear, practical before-and-after suggestions to improve your CV, without ever inventing experience.',
      },
    ],
  },
  employers: {
    id: 'employers',
    title: 'For employers (SMEs)',
    tab: 'For employers',
    items: [
      {
        title: 'Job Posting',
        text: 'Publish a job or internship in minutes and mark the must-have skills.',
      },
      {
        title: 'Ranked Candidates with Clear Reasons',
        text: 'On the Starter and Growth plans, every applicant is ranked and the platform explains why.',
        link: { phrase: 'Starter and Growth plans', href: '/features/#pricing' },
      },
      {
        title: 'Application Tracking',
        text: 'Move applicants from Applied to Shortlisted, Interview, and Accepted or Rejected, in bulk if you like.',
      },
    ],
  },
  tracking: {
    eyebrow: 'APPLICATION TRACKING',
    title: 'Know where every applicant stands.',
    // `tone` sets the dot colour (and the border for Accepted).
    stages: [
      { name: 'Applied', text: 'New applications, ranked by match score.', tone: 'muted' },
      { name: 'Shortlisted', text: 'The candidates you want to look at closely.', tone: 'teal' },
      { name: 'Interview', text: 'Invited to meet your team.', tone: 'teal' },
      { name: 'Accepted', text: 'Your new hire.', tone: 'accepted' },
      { name: 'Rejected', text: 'Told the reason, so they can improve.', tone: 'rejected' },
    ],
  },
};
