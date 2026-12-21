export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  focus: string[];
  problem: string;
  approach: string;
  implementation: string[];
  results: string;
  status: string;
  technologies: string[];
  technologyLabel?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: 'flight-delay-prediction',
    title: 'Flight Delay Prediction',
    shortDescription:
      'A Databricks pipeline that joins 20.9 million U.S. flight records with hourly airport weather to support models that predict delays and cancellations.',
    focus: ['Machine learning', 'Aviation data'],
    problem:
      'Flight disruptions create operational costs for airlines and uncertainty for passengers. The goal is to test whether information available before departure can flag higher-risk flights early enough to support planning.',
    approach:
      'Iteration one engineered flight features such as scheduled hour and airline, then compared supervised models using precision, recall, F1-score, and RMSE. Iteration two moves the data work to Databricks, where a Bronze, Silver, and Gold pipeline cleans the flight records and joins them with hourly airport weather. I checked that flight IDs stay unique and that the weather joins preserve the source flight count.',
    implementation: [
      'Cleaned and normalized historical U.S. DOT flight records, with airport reference data.',
      'Joined hourly airport weather observations to each flight, using time-zone-aware timestamps.',
      'Processed the data in Bronze, Silver, and Gold layers in Databricks, with validation, deduplication, and Delta Lake storage.',
      'Engineered features, including airport traffic, for the delay and cancellation models.',
    ],
    results:
      'Tree-based models improved recall but reduced precision. That tradeoff, together with prior research, identified weather as the main missing signal and motivated the second iteration.',
    status:
      'The data pipeline is built. I will add model results here as the weather-aware modeling work progresses.',
    technologies: ['Python', 'SQL', 'PySpark', 'Databricks', 'Delta Lake', 'pandas', 'scikit-learn', 'Open-Meteo API', 'BTS Data'],
    github: 'https://github.com/ecillie/flight-delay-prediction',
  },
  {
    slug: 'airline-route-exit-analysis',
    title: 'Airline Route Exit Analysis',
    shortDescription:
      'Economics research on how low-cost carrier exits affect airfares, built from my honors thesis on Frontier leaving Albany.',
    focus: ['Economics research', 'Aviation markets'],
    problem:
      'Most research on low-cost carriers studies market entry. This project examines exit: what happens to fares and competition when that pressure is removed.',
    approach:
      'The thesis used DOT DB1B fare data from 2021 Q1 to 2023 Q4 and a difference-in-differences model comparing treated Albany routes with control routes from Syracuse, with parallel-trends and spillover robustness tests. The expanded project combines T-100, DB1B, and On-Time Performance data, matches each Frontier, Spirit, and Allegiant exit with comparable control routes, and builds nine-quarter event windows: four quarters before, the exit quarter, and four after.',
    implementation: [
      'Built route-quarter panels from multiple large BTS datasets.',
      'Detected eligible carrier-route exits and constructed matched control markets.',
      'Preserved marketing versus operating carrier attribution through explicit crosswalks.',
      'Ran difference-in-differences, event-study, spillover, and robustness analyses.',
      'Scored airlines on a business-model spectrum built from six indices and 20 product and organizational measures.',
    ],
    results:
      'The Albany thesis found an approximately 7.15% fare increase relative to matched Syracuse routes after Frontier exited, consistent in magnitude with findings on low-cost carrier entry. The expanded study covers 87 Frontier, Spirit, and Allegiant route exits from 2021 to 2025. After an exit, average fares rose by about 0.10 to 0.16 log points relative to matched control routes, depending on the specification, while passengers and departures fell. These are descriptive comparisons: the control design does not establish causal identification.',
    status:
      'The 87-exit matched event study, the thesis robustness checks, the business-model scores, and a combined flight panel linking On-Time, T-100, DB1B, and exit data are built.',
    technologies: ['Python', 'pandas', 'NumPy', 'statsmodels', 'SciPy', 'Matplotlib', 'BTS T-100', 'DB1B', 'On-Time Performance Data'],
    github: 'https://github.com/ecillie/airline-route-exit-pricing',
  },
  {
    slug: 'fbo-operations-platform',
    title: 'FBO Operations Platform',
    shortDescription:
      'Architecture and database design for a full-stack platform that coordinates aircraft visits, parking, services, fuel, and staff at an airport FBO.',
    focus: ['Full-stack architecture', 'Airport operations'],
    problem:
      'Fixed base operators (FBOs) coordinate aircraft movement, ramp space, fueling, services, equipment, and personnel in real time. Disconnected systems and manual handoffs make that activity hard to track, assign, and audit when plans change.',
    approach:
      'React and TypeScript frontend, a modular Java Spring Boot backend, and PostgreSQL for operational data. The design emphasizes transactional consistency, auditability, role-based workflows, and a staged path from local development to production.',
    implementation: [
      'Mapped MVP actors, airport workflows, and operational data flows.',
      'Designed the PostgreSQL relational model and schema baseline.',
      'Defined frontend, backend, API, security, deployment, and observability boundaries.',
      'Translated the architecture into a testable solo-developer implementation plan.',
    ],
    results:
      'The architecture and database foundation cover aircraft visits, parking assignment, services, fuel inventory, workforce scheduling, and dispatch. Database, API, security, deployment, testing, and recovery decisions are documented before application code.',
    status:
      'Architecture and the database baseline are complete. Application and infrastructure implementation are next.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Modulith',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Spring Data JPA',
      'Flyway',
      'Vite',
      'Material UI',
      'Docker',
      'GitHub Actions',
    ],
    technologyLabel: 'Planned stack',
    github: 'https://github.com/ecillie/fbo-operations-platform',
  },
  {
    slug: 'nhl-contract-valuation',
    title: 'NHL Player and Contract Value',
    shortDescription:
      'Full-stack NHL analytics application that tracks player performance, contracts, and team cap data, and uses machine learning to project each skater’s next-season value.',
    focus: ['Full-stack ML', 'Hockey analytics'],
    problem:
      'Judging whether a contract is worth its cap hit starts with a consistent measure of what a player contributes. That measure needs clean historical statistics, contract, and salary-cap data from several public sources, joined at the player-season level.',
    approach:
      'Ingestion pipelines load NHL, MoneyPuck, CapSpace, and AHL data into PostgreSQL. Each player-season gets a hockey value: Game Score per 60 above replacement multiplied by time-on-ice hours. A gradient-boosted scikit-learn model projects next-season hockey value for skaters. FastAPI serves the data and projections to a React and TypeScript interface, and Terraform deploys the stack to Azure in separate nonprod and prod environments.',
    implementation: [
      'Ingested player statistics, rosters, contracts, and schedules from NHL, MoneyPuck, CapSpace, and AHL feeds.',
      'Modeled players, contracts, seasons, and teams in PostgreSQL with SQLAlchemy and Alembic migrations.',
      'Trained a gradient-boosted skater model on replacement-level features to project next-season hockey value.',
      'Deployed the API and ingestion job as Docker containers on Azure Container Apps and the React frontend on Azure Static Web Apps, with releases through GitHub Actions.',
    ],
    results:
      'Player pages show current hockey value, the next-season projection, contract and cap-hit history, and season-by-season statistics. Team pages show rosters, contracts, and cap totals.',
    status:
      'Version 1.0.3 runs on Azure as of December 2026. Planned work includes scheduled data updates and salary and contract-value models that compare projected value with cap hit.',
    technologies: [
      'Python',
      'FastAPI',
      'scikit-learn',
      'pandas',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'React',
      'TypeScript',
      'Vite',
      'Docker',
      'Terraform',
      'Azure',
      'GitHub Actions',
    ],
    github: 'https://github.com/ecillie/hockey-analytics',
  },
];

export type OtherProject = {
  title: string;
  description: string;
  status: string;
  technologies: string[];
  link?: string;
};

export const otherProjects: OtherProject[] = [
  {
    title: 'Flight Deal Tracker',
    description:
      'Configurable Python tracker that searches flexible routes, ranks flight options, tracks fare history, and sends automated email reports.',
    status: 'Ongoing',
    technologies: ['Python', 'SerpApi', 'GitHub Actions'],
    link: 'https://github.com/ecillie/flight-deal-tracker',
  },
  {
    title: 'Crowd Group Detection Capstone',
    description:
      'Computer science capstone using YOLO and DeepSORT to detect and track people in video, then classify groups by spatial proximity and movement patterns.',
    status: 'Completed June 2026',
    technologies: ['Python', 'YOLO', 'DeepSORT', 'Computer Vision'],
    link: 'https://github.com/ecillie/crowd-group-detection-capstone',
  },
  {
    title: 'Robot Jump Rope',
    description:
      'Programmed a TurtleBot with ROS 2 to play jump rope with a laser, adjusting its speed to challenge a human participant.',
    status: 'Completed June 2026',
    technologies: ['ROS 2', 'TurtleBot'],
  },
  {
    title: 'NHL Contract-Year Performance',
    description:
      'Led a three-person research team studying whether NHL players outperform their career baselines in contract years. Consolidated more than 70 datasets, ran fixed-effects regressions on 2008 to 2024 data, and found no statistically significant increase. Produced a 30-page paper and a 50-minute presentation.',
    status: 'Completed June 2025',
    technologies: ['Python', 'pandas', 'Econometrics'],
  },
  {
    title: 'U.S. Airline Industry Analysis',
    description:
      'Analyzed airline market concentration at the national, airport, and route levels using HHI and CR4, and evaluated major mergers using antitrust and competition frameworks. Identified hub dominance and route-level competition as primary drivers of pricing power.',
    status: 'Completed March 2026',
    technologies: ['HHI', 'CR4', 'Economics research'],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
