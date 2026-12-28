export type ExperienceItem = {
  period: string;
  role: string;
  organization: string;
  location?: string;
  context?: string;
  bullets: string[];
  technologies: string[];
  featured?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    period: 'June 2026 to present',
    role: 'Software Engineer I',
    organization: 'LexisNexis Risk Solutions, Insurance Analytics Platform Team',
    location: 'Alpharetta, GA',
    bullets: [
      'Research and implement CI/CD pipeline automation with senior engineers to modernize and streamline the software release process.',
      'Built the initial proof of concept for a LangGraph-based AI agent that summarizes and explains legacy codebases, then supported the team’s development of the next iteration.',
      'Build Grafana dashboards with stakeholders to improve visibility into product performance and operational metrics.',
    ],
    technologies: ['CI/CD', 'LangGraph', 'Grafana', 'AI tooling'],
    featured: true,
  },
  {
    period: 'May to July 2025',
    role: 'Software Engineer Intern',
    organization: 'LexisNexis Risk Solutions, Risk Defense Platform Team',
    location: 'Alpharetta, GA',
    bullets: [
      'Tuned Azure Blob Storage concurrency and block sizes through load testing to improve throughput and reduce timeouts.',
      'Increased JUnit test coverage across multiple Java-based packages.',
      'Developed full-stack functionality for automated export of results to Excel.',
    ],
    technologies: ['Java', 'JUnit', 'Azure Blob Storage', 'Excel'],
    featured: true,
  },
  {
    period: 'June 2023 to August 2025',
    role: 'Line Service Technician (Seasonal)',
    organization: 'Nantucket Memorial Airport',
    location: 'Nantucket, MA',
    bullets: [
      'Coordinated fuel orders and aircraft servicing to support quick turnarounds on the General Aviation ramp.',
      'Performed aircraft fueling, ground power connections, and lavatory service.',
      'Directed passenger movement in compliance with FAA and TSA safety requirements, and coordinated vehicle movement with the tower and airport staff.',
    ],
    technologies: [],
    featured: true,
  },
  {
    period: '2023 to June 2026',
    role: 'B.S. Computer Science and B.A. Economics',
    organization: 'Union College',
    location: 'Schenectady, NY',
    bullets: [
      'GPA 3.6, cum laude, with departmental honors in Economics and Computer Science.',
      'Student Manager, NCAA Division I Men’s Ice Hockey, supporting equipment and team operations.',
    ],
    technologies: [],
  },
];
