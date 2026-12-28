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
      'Iteration one used 2015 U.S. flight data to compare logistic regression, random forest, and XGBoost on cancellations, delays of 15 minutes or more, and delay length. Iteration two moves the data work to Databricks, where a Bronze, Silver, and Gold pipeline cleans the flight records and joins them with hourly airport weather. I checked that flight IDs stay unique and that the weather joins preserve the source flight count.',
    implementation: [
      'Cleaned and normalized U.S. DOT flight records from 2023 to 2025, with airport reference data.',
      'Joined hourly airport weather observations to each flight, using time-zone-aware timestamps.',
      'Processed the data in Bronze, Silver, and Gold layers in Databricks, with validation, deduplication, and Delta Lake storage.',
      'Engineered features for the delay and cancellation models, including airport traffic, hub size, carrier business model, and weather at departure.',
      'Scheduled a monthly GitHub Actions run that collects new weather and airport data, uploads it to Databricks, and starts the pipeline, replacing manual uploads.',
    ],
    results:
      'In iteration one, the models caught more than half of the delayed and cancelled flights, but most of their warnings were false alarms, and none beat a simple baseline at predicting delay length. The paper concluded that the models needed better inputs, such as weather and airport congestion, which motivated the second iteration.',
    status:
      'The data pipeline is built, and weather and airport updates are scheduled monthly. I am now moving the flight records to one shared copy that this project and the route exit study both read, so the same data is not stored twice. Training models on the new features comes after that.',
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
      'The thesis used DOT DB1B fare data from 2021 Q4 to 2023 Q4 and a difference-in-differences model comparing treated Albany routes with control routes from Syracuse, with parallel-trends and spillover robustness tests. The expanded project, still in progress, combines T-100, DB1B, and On-Time Performance data, matches each Frontier, Spirit, and Allegiant exit with comparable control routes, and builds nine-quarter event windows: four quarters before, the exit quarter, and four after.',
    implementation: [
      'Built route-quarter panels from multiple large BTS datasets.',
      'Detected eligible carrier-route exits and constructed matched control markets.',
      'Preserved marketing versus operating carrier attribution through explicit crosswalks.',
      'Ran difference-in-differences, event-study, spillover, and robustness analyses for the thesis.',
      'Scored airlines on a business-model spectrum built from six indices and 20 product and organizational measures.',
      'Reorganized separate research scripts into one command-line pipeline, so each study runs through the same download, cleaning, modeling, and reporting stages.',
      'Rebuilt the thesis from freshly downloaded source data to confirm it can be reproduced. The rebuilt summary, regression, and robustness tables match the published ones.',
    ],
    results:
      'The Albany thesis found an approximately 7.15% fare increase relative to matched Syracuse routes after Frontier exited, consistent in magnitude with findings on low-cost carrier entry. The expanded study of Frontier, Spirit, and Allegiant exits is still in progress, so I am not reporting results from it yet.',
    status:
      'The thesis and its rebuild are complete. The expanded event study of route exits across Frontier, Spirit, and Allegiant is in progress.',
    technologies: ['Python', 'pandas', 'NumPy', 'statsmodels', 'SciPy', 'Matplotlib', 'BTS T-100', 'DB1B', 'On-Time Performance Data'],
    github: 'https://github.com/ecillie/airline-route-exit-pricing',
  },
  {
    slug: 'fbo-operations-platform',
    title: 'FBO Operations Platform',
    shortDescription:
      'Full-stack platform, in development, that coordinates aircraft visits, parking, services, fuel, and staff at an airport FBO.',
    focus: ['Full-stack development', 'Airport operations'],
    problem:
      'Fixed base operators (FBOs) coordinate aircraft movement, ramp space, fueling, services, equipment, and personnel in real time. Disconnected systems and manual handoffs make that activity hard to track, assign, and audit when plans change.',
    approach:
      'A React and TypeScript frontend, a modular Java Spring Boot backend, and PostgreSQL for operational data. The rules put correctness first: a parking spot cannot be given to two aircraft at once, fuel movements go into an append-only ledger, and every action is checked against the user’s role.',
    implementation: [
      'Designed the PostgreSQL schema and manage it with Flyway migrations.',
      'Built backend services for aircraft visits, parking, service requests, task dispatch, worker shifts, and fuel inventory, with module boundaries checked by Spring Modulith.',
      'Added sign-in through OpenID Connect, role-based permissions, and an append-only audit log.',
      'Published an OpenAPI contract and generated the frontend’s typed API client from it.',
      'Built the React application shell with sign-in, navigation, and permission-aware pages.',
    ],
    results:
      'Staff sign-in works in the browser, and airport settings can be read and saved through the API; the settings screen is still to come. I built this path first to prove login, permissions, and audit logging before adding the daily ramp workflows. The backend rules for those workflows are written but not yet available through the API.',
    status:
      'In active development. It runs locally and is not deployed; hosting is deliberately outside the first version. Next are the API endpoints and screens for daily ramp work.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Modulith',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Spring Data JPA',
      'Flyway',
      'OpenAPI',
      'TanStack Query',
      'Vite',
      'Material UI',
      'Docker',
      'GitHub Actions',
    ],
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
      'Ingestion pipelines load NHL, MoneyPuck, CapSpace, CapWages, and AHL data into PostgreSQL. Each player-season gets a hockey value: Game Score per 60 above replacement multiplied by time-on-ice hours. A gradient-boosted scikit-learn model projects next-season hockey value for skaters. FastAPI serves the data and projections to a React and TypeScript interface, and Terraform deploys the stack to Azure in separate nonprod and prod environments.',
    implementation: [
      'Ingested player statistics, rosters, contracts, and schedules from NHL, MoneyPuck, CapSpace, CapWages, and AHL sources.',
      'Modeled players, contracts, seasons, and teams in PostgreSQL with SQLAlchemy and Alembic migrations.',
      'Trained a gradient-boosted skater model on replacement-level features to project next-season hockey value.',
      'Deployed the API and ingestion job as Docker containers on Azure Container Apps and the React frontend on Azure Static Web Apps, with releases through GitHub Actions.',
    ],
    results:
      'Player pages show current hockey value, the next-season projection, contract and cap-hit history, and season-by-season statistics. Team pages show rosters, contracts, and cap totals, and a comparison page puts two to four players side by side.',
    status:
      'Version 1.0.3 runs on Azure as of December 2026, with statistics through the 2025–26 season. Version 1.0.4, in progress, reworks data loading so that updates can run on a schedule instead of by hand. Salary models that compare projected value with cap hit are planned after that.',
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
    link: '/blog/nhl-contract-year-performance',
  },
  {
    title: 'U.S. Airline Industry Analysis',
    description:
      'Analyzed airline market concentration at the national, airport, and route levels using HHI and CR4, and evaluated major mergers using antitrust and competition frameworks. Identified hub dominance and route-level competition as primary drivers of pricing power.',
    status: 'Completed March 2026',
    technologies: ['HHI', 'CR4', 'Economics research'],
    link: '/blog/commercial-aviation-industry-report',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
