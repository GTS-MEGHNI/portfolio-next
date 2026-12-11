export interface Job {
  company: string
  /** Short form used on the engagement chart axis. */
  shortName: string
  role: string
  type?: 'Contract' | 'Freelance' | 'Research'
  period: string
  /** First month of the engagement, `YYYY-MM`. Drives the engagement chart. */
  start: string
  /** Last month, `YYYY-MM`; `null` means ongoing. */
  end: string | null
  location: string
  bullets: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    company: 'Sadeem Informatique',
    shortName: 'Sadeem',
    role: 'CTO',
    period: 'Apr 2024 – Present',
    start: '2024-04',
    end: null,
    location: 'Algiers · Remote',
    bullets: [
      "Lead the technical department: architecture, development, integration, and DevOps. Write the technical specifications for the company's projects and design their architecture before development starts.",
      'Started on full-stack Laravel projects, then moved to backend work as the company took on bigger products: REST API design, database modelling, and system architecture.',
      'Took over DevOps as the products grew: set up and run the company’s <strong>production Linux servers</strong>, and replaced manual SSH/FTP deploys with automated pipelines (Jenkins, GitHub Actions, Slack alerts), <strong>cutting deployment time from ~2 hrs to minutes</strong>. Every environment is monitored with Beszel and Uptime Kuma.',
      'Lead development of a <strong>streaming platform</strong> covering video playback and the video encoding platform behind it.',
      'Led the solution architecture of 3 major projects: application, cache, file storage, and database each run on their own servers, with separate pre-production and production environments.',
      'Mentored 5+ junior developers on backend practices, Git workflows, and branching rules; ran code reviews and took part in scrum meetings.',
      'Wrote <strong>8 technical articles</strong> for the Sadeem engineering blog covering backend architecture and DevOps best practices.',
      'Built Watchtower, an in-house tool (NestJS, React, TypeScript) that collects errors and logs from the company’s client projects in production. Logs are stored in ClickHouse, with PostgreSQL and Redis alongside, and each project reports through a small SDK.',
    ],
    stack: ['Laravel', 'MySQL', 'PostgreSQL', 'Docker', 'Jenkins', 'GitHub Actions', 'Redis', 'Swagger', 'Linux', 'Nginx', 'Apache', 'TypeScript', 'Python', 'Express.js', 'Microsoft SQL Server', 'Beszel', 'Uptime Kuma', 'NestJS', 'React', 'ClickHouse'],
  },
  {
    company: 'Felhanout',
    shortName: 'Felhanout',
    role: 'Lead Backend Developer',
    type: 'Contract',
    period: 'Dec 2023 – Jan 2024',
    start: '2023-12',
    end: '2024-01',
    location: 'Ben Aknoun, Algiers · Remote',
    bullets: [
      'Led backend design and development, solved the main architecture problems, and guided the dev team.',
    ],
    stack: ['Laravel', 'MySQL', 'PHPUnit', 'Git'],
  },
  {
    company: 'sihaclub.com · jexury.com · Numisky',
    shortName: 'Freelance × 3',
    role: 'Backend Engineer',
    type: 'Freelance',
    period: 'May 2020 – Apr 2022',
    start: '2020-05',
    end: '2022-04',
    location: 'Remote',
    bullets: [
      'Led backend for 3 live platforms: REST APIs, user accounts, scheduling, and payments (Stripe, SATIM). <strong>One platform grew to 1k+ users</strong>.',
      'Integrated Google, Facebook, and OpenWeatherMap APIs, and handled deployment on Linux/Apache servers.',
    ],
    stack: ['Laravel', 'MySQL', 'Apache', 'Linux', 'Stripe', 'SATIM', 'Google API', 'Facebook API'],
  },
  {
    company: 'CERIST Research Center',
    shortName: 'CERIST',
    role: 'AI Engineer',
    type: 'Research',
    period: 'Apr 2021 – Jul 2022',
    start: '2021-04',
    end: '2022-07',
    location: 'Algiers',
    bullets: [
      'Built deep learning models (Python, TensorFlow) that predict how often scientific articles will be cited; worked on feature engineering and processing large datasets.',
    ],
    stack: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
]
