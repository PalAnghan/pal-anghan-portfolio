export interface HeroTheme {
  id: 'data-analytics' | 'bi-dashboards' | 'frontend-web' | 'backend-apis' | 'full-stack';
  pillLabel: string;
  eyebrow: string;
  darkBg: string;
  accentBg: string;
  question: string;
  answer: string;
  answerSub: string;
  questionSub: string;
}

export const HERO_THEMES: HeroTheme[] = [
  {
    id: 'data-analytics',
    pillLabel: 'Data Analytics',
    eyebrow: '01 / DATA ANALYST · OPEN TO FULL-TIME ROLES',
    darkBg: '#09090B',
    accentBg: '#D4AF7A',
    question: 'Drowning in messy data?',
    answer: 'Clear decisions.',
    answerSub:
      'Data Analyst (CGPA 8.5) turning 541,909+ raw rows into revenue, margin, and KPI clarity using SQL, Power BI, Python & Excel.',
    questionSub:
      '387K+ LinkedIn reach · ~9,000 Swiggy listings & 541,909 retail transactions turned into executive decisions.',
  },
  {
    id: 'bi-dashboards',
    pillLabel: 'BI Dashboards',
    eyebrow: '02 / POWER BI & DAX ARCHITECTURE',
    darkBg: '#0F172A',
    accentBg: '#E2E8F0',
    question: 'Guessing your KPIs?',
    answer: 'See every metric.',
    answerSub: 'Star-schema models, custom DAX measures, and automated executive reporting.',
    questionSub: 'Spot margin leaks, regional benchmarks, and daily trends in seconds.',
  },
  {
    id: 'frontend-web',
    pillLabel: 'Frontend Web',
    eyebrow: '03 / REACT · TYPESCRIPT · MOTION',
    darkBg: '#111215',
    accentBg: '#F4F1EA',
    question: 'Slow, outdated site?',
    answer: 'Built to convert.',
    answerSub: 'Responsive interfaces in React, TypeScript, Tailwind CSS, and 60fps interactions.',
    questionSub: 'Zero layout shift, crisp typography, and tactile visual craft.',
  },
  {
    id: 'backend-apis',
    pillLabel: 'Backend & APIs',
    eyebrow: '04 / NODE.JS · MYSQL · MONGODB',
    darkBg: '#0A0A0C',
    accentBg: '#A3C9A8',
    question: 'Fragile server logic?',
    answer: 'Rock-solid APIs.',
    answerSub: 'Normalized MySQL/MongoDB schemas, REST endpoints, auth, and strict validation.',
    questionSub: 'Clean database architecture built for scale and predictable query speed.',
  },
  {
    id: 'full-stack',
    pillLabel: 'Full-Stack',
    eyebrow: '05 / END-TO-END PRODUCT & DATA',
    darkBg: '#0C0A09',
    accentBg: '#E6765C',
    question: 'Need idea to launch?',
    answer: 'Ship it live.',
    answerSub: 'Database, backend API, modern frontend, and analytics instrumentation in one build.',
    questionSub: 'From full-stack deployment to decoding what the product data says.',
  },
];

export const CONTACT_LINKS = {
  email: 'palanghan8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pal-anghan/',
  linkedinServices: 'https://www.linkedin.com/in/pal-anghan/details/services/',
  github: 'https://github.com/PalAnghan',
  resumePath: '/Pal_Anghan_Resume.pdf',
} as const;

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'why-data', label: 'Why Data' },
  { id: 'work', label: 'Work' },
  { id: 'impact', label: 'Impact' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
];

export interface JourneyMilestone {
  year: string;
  title: string;
  detail: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2023',
    title: 'BCA Start',
    detail: 'Began BCA at ITM SLS Baroda University with zero coding background—just curiosity.',
  },
  {
    year: '2024',
    title: 'Full-Stack MERN',
    detail: 'Mastered JavaScript, React, Node.js, Express, and MongoDB building web apps & REST APIs.',
  },
  {
    year: '2025',
    title: 'UrbanNest & RudraByte',
    detail: 'Shipped UrbanNest platform, interned at RudraByte Infotech, and launched Fiverr freelancing.',
  },
  {
    year: '2026',
    title: 'Pivot to Data & Trinex Global',
    detail: 'Focused on SQL, Power BI, Python & Excel—joining Trinex Global as MIS & Data Analytics Intern.',
  },
];

export interface WhyDataPillar {
  index: string;
  label: string;
  title: string;
  description: string;
  proofBadge: string;
}

export const WHY_DATA_PILLARS: WhyDataPillar[] = [
  {
    index: '01',
    label: '01 / Revenue Leakage',
    title: 'Stop Silent Losses',
    description:
      'Returns, pricing gaps, and unmeasured churn quietly erode margins—isolated 896.81K in retail returns across 541,909 transactions.',
    proofBadge: '896.81K returns isolated · 541,909 rows',
  },
  {
    index: '02',
    label: '02 / Evidence Over Guesswork',
    title: 'Back Decisions With Proof',
    description:
      'Guessing which city, SKU, or customer tier performs wastes capital. Clean SQL Star Schemas and DAX KPIs replace gut instinct with audited numbers.',
    proofBadge: 'SQL Star Schema · Verified DAX KPIs',
  },
  {
    index: '03',
    label: '03 / Reporting Velocity',
    title: 'Hours Into One Click',
    description:
      'Automated Python, Excel, and Power BI workflows eliminate repetitive CSV cleanup so teams review live KPIs in seconds instead of hours.',
    proofBadge: 'Manual Cleanup → One-Click BI',
  },
];

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  stackLabel: string;
  stack: string[];
  headlineMetric: string;
  summary: string;
  businessImpact: string;
  codeLanguage: 'DAX' | 'SQL';
  codeTitle: string;
  codeSnippet: string;
  previewImage?: string;
  repoUrl: string;
  metrics: { label: string; value: string }[];
  architectureNotes: string[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'swiggy-restaurant-analytics',
    index: '01',
    title: 'Swiggy Restaurant Analytics',
    stackLabel: 'Power BI · DAX',
    stack: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    headlineMetric: '~9,000 restaurants across 9 Indian cities',
    summary:
      'City-level restaurant intelligence comparing listing volume, price-tier segmentation, and customer ratings across nine major Indian metros.',
    businessImpact:
      'Highlighted 56.56% mid-range saturation across 9 Indian cities; identified Kolkata (1,346) as high-density market, Chennai (3.78) as quality benchmark, and Ahmedabad as fastest avg delivery (44.71 min) for expansion/pricing decisions.',
    codeLanguage: 'DAX',
    codeTitle: 'Mid-Range Share & City Benchmark Measures',
    codeSnippet: `Mid_Range_Share_% =
DIVIDE(
    CALCULATE(COUNTROWS(Restaurants), Restaurants[Price_Tier] = "Mid-Range"),
    COUNTROWS(Restaurants),
    0
)

City_Avg_Rating =
AVERAGEX(
    VALUES(Restaurants[Restaurant_ID]),
    CALCULATE(AVERAGE(Restaurants[Rating]))
)`,
    previewImage: '/images/swiggy-dashboard.png',
    repoUrl: 'https://github.com/PalAnghan/Swiggy-Restaurant-Analytics-PowerBI',
    metrics: [
      { label: 'Coverage', value: '~9,000 Listings' },
      { label: 'Count Leader', value: 'Kolkata (1,346)' },
      { label: 'Rating Leader', value: 'Chennai (3.78)' },
      { label: 'Fastest Delivery', value: '44.71 min' },
    ],
    architectureNotes: [
      'Normalized multi-city raw datasets in Power Query across pricing brackets (56.56% mid-range), delivery times, and rating numerics.',
      'Built dynamic DAX KPIs surfacing Kolkata volume density, Chennai rating leadership, and Ahmedabad fastest avg delivery (44.71 min).',
      'Structured executive overview and city drill-downs with restrained typographic hierarchy.',
    ],
  },
  {
    id: 'retail-sales-analytics-dashboard',
    index: '02',
    title: 'Retail Sales Analytics Dashboard',
    stackLabel: 'Power BI · DAX',
    stack: ['Power BI', 'DAX', 'Star Schema', 'Time Intelligence'],
    headlineMetric: '541,909 transactions · 10.67M total sales',
    summary:
      'Commercial sales and return-leakage telemetry tracking gross revenue, order cadence, customer cohorts, and return impact at half-million-row scale.',
    businessImpact:
      'Quantified 896.81K return leakage against 10.67M sales across 541,909 transactions (~8.4% gross return ratio), isolating top return-driving segments and peak monthly trends.',
    codeLanguage: 'DAX',
    codeTitle: 'Net Sales & Return Leakage Ratio (DAX)',
    codeSnippet: `Return_Leakage_Amount =
CALCULATE(
    ABS(SUM(Fact_Sales[Line_Total])),
    Fact_Sales[Quantity] < 0
)

Gross_Return_Ratio_% =
DIVIDE(
    [Return_Leakage_Amount],
    [Gross_Sales_Amount],
    0
)`,
    previewImage: '/images/retail-dashboard.png',
    repoUrl: 'https://github.com/PalAnghan/Retail-Sales-Analytics-PowerBI',
    metrics: [
      { label: 'Transactions', value: '541,909' },
      { label: 'Total Sales', value: '10.67M' },
      { label: 'Orders / Customers', value: '26K / 4K' },
      { label: 'Returns', value: '896.81K' },
    ],
    architectureNotes: [
      'Modeled 541,909 invoice lines into a clean star schema separating date, customer, and transaction facts.',
      'Separated 896.81K in return volume from gross sales to keep net margin diagnostics unambiguous.',
      'Surfaced order-frequency behavior across 26K orders and 4K active customer accounts.',
    ],
  },
  {
    id: 'smart-event-management-system',
    index: '03',
    title: 'Smart Event Management System',
    stackLabel: 'MySQL · SQL',
    stack: ['MySQL', 'SQL', 'Window Functions', 'Relational Modeling'],
    headlineMetric: 'Normalized relational schema · Analytical SQL reporting',
    summary:
      'Relational MySQL database governing events, venues, organizers, attendees, bookings, and payments—paired with analytical reporting queries.',
    businessImpact:
      'Eliminated manual booking conflicts with a 6-table normalized MySQL schema and automated revenue/attendance SQL reporting.',
    codeLanguage: 'SQL',
    codeTitle: 'Organizer Revenue Rank & Payment Tiering (MySQL)',
    codeSnippet: `SELECT
    o.organizer_name,
    COUNT(DISTINCT b.booking_id) AS confirmed_bookings,
    SUM(p.amount) AS gross_revenue,
    DENSE_RANK() OVER (ORDER BY SUM(p.amount) DESC) AS revenue_rank,
    CASE
        WHEN SUM(p.amount) >= 100000 THEN 'Tier A'
        ELSE 'Standard'
    END AS partner_tier
FROM Organizers o
JOIN Events e ON o.organizer_id = e.organizer_id
JOIN Bookings b ON e.event_id = b.event_id
JOIN Payments p ON b.booking_id = p.booking_id
WHERE p.payment_status = 'Completed'
GROUP BY o.organizer_id, o.organizer_name;`,
    repoUrl: 'https://github.com/PalAnghan/Smart_Event_Management_System',
    metrics: [
      { label: 'Architecture', value: '6 Normalized Tables' },
      { label: 'Joins & Logic', value: 'Joins & Subqueries' },
      { label: 'Analytics', value: 'Window Functions' },
      { label: 'Reporting', value: 'CASE Summaries' },
    ],
    architectureNotes: [
      'Designed normalized tables with strict foreign-key integrity across Events, Venues, Organizers, Attendees, Bookings, and Payments.',
      'Authored multi-table JOINs, subqueries, and window functions to rank organizer revenue and venue occupancy.',
      'Implemented CASE-driven operational status reports for booking conversion and settlement tracking.',
    ],
  },
];

export interface AdditionalRepo {
  name: string;
  stack: string;
  highlight: string;
  repoUrl: string;
}

export const ADDITIONAL_REPOS: AdditionalRepo[] = [
  {
    name: 'Global Happiness Analysis',
    stack: 'Python · Pandas · Jupyter',
    highlight: '2,116 records across 13 variables (2011–2025) with 2025 rankings & India focus.',
    repoUrl: 'https://github.com/PalAnghan/Global-Happiness-Analysis',
  },
  {
    name: 'Nutrivision AI',
    stack: 'JavaScript · Full-Stack AI',
    highlight: 'Food image analyzer returning calories, protein, health score & age-based guidance.',
    repoUrl: 'https://github.com/PalAnghan/Nutrivision-AI-Food-Nutrition-Analyzer',
  },
  {
    name: 'SQL Final Project',
    stack: 'MySQL · SQL Analytics',
    highlight: 'End-to-end relational database querying, aggregations, joins, and analytical reporting.',
    repoUrl: 'https://github.com/PalAnghan/SQL-Final-Project',
  },
];

export const GITHUB_SUMMARY = {
  handle: '@PalAnghan',
  repos: '40 repos',
  contributions: '448 contributions',
  stars: '11 stars',
} as const;

export type ServiceCategory = 'All' | 'Data & BI' | 'Full-Stack Web';

export interface ServiceItem {
  number: string;
  category: Exclude<ServiceCategory, 'All'>;
  title: string;
  description: string;
  deliverable: string;
  tools: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    category: 'Data & BI',
    title: 'Data Cleaning & Preparation',
    description:
      'Removing duplicates, handling nulls, and standardizing messy CSV, Excel, or SQL datasets for reliable analysis.',
    deliverable: 'Analysis-ready tables & validation rules',
    tools: ['SQL', 'Power Query', 'Python'],
  },
  {
    number: '02',
    category: 'Data & BI',
    title: 'Data Modeling & SQL Architecture',
    description:
      'Star Schema design, normalized MySQL schemas, complex joins, CTEs, and analytical window functions.',
    deliverable: 'Normalized ERD & tuned reporting queries',
    tools: ['MySQL', 'SQL', 'Star Schema'],
  },
  {
    number: '03',
    category: 'Data & BI',
    title: 'Power BI & Executive Dashboards',
    description:
      'Interactive KPI dashboards, custom DAX measures, drill-through views, and automated reporting.',
    deliverable: 'Multi-page BI report & DAX KPI layer',
    tools: ['Power BI', 'DAX', 'Data Modeling'],
  },
  {
    number: '04',
    category: 'Data & BI',
    title: 'Python & Excel Analytics Automation',
    description:
      'EDA notebooks (Pandas/NumPy), trend diagnostics, and automated MIS and Excel reporting workflows.',
    deliverable: 'Repeatable EDA scripts & MIS workbooks',
    tools: ['Python', 'Pandas', 'Excel'],
  },
  {
    number: '05',
    category: 'Full-Stack Web',
    title: 'Frontend Web Development',
    description:
      'Fast, responsive React, TypeScript, and Tailwind CSS interfaces with modern scroll and UI motion.',
    deliverable: 'Pixel-crisp responsive web UI',
    tools: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    number: '06',
    category: 'Full-Stack Web',
    title: 'Backend & REST API Development',
    description:
      'Scalable Node.js, Express, and MySQL/MongoDB backends with clean architecture, auth, and validation.',
    deliverable: 'Documented REST endpoints & auth layer',
    tools: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    number: '07',
    category: 'Full-Stack Web',
    title: 'End-to-End Full-Stack Web Apps',
    description:
      'Idea-to-deployment builds combining database design, APIs, modern UI, security hardening, and cloud hosting.',
    deliverable: 'Production web app live on custom domain',
    tools: ['Full-Stack', 'MySQL', 'Cloudflare'],
  },
  {
    number: '08',
    category: 'Full-Stack Web',
    title: 'Website Performance & Bug Fixing',
    description:
      'Responsive mobile fixes, layout polish, UI optimization, and production deployment troubleshooting.',
    deliverable: 'Zero-overflow mobile & speed audit fixes',
    tools: ['TypeScript', 'Vite', 'Debugging'],
  },
];

export interface ImpactStat {
  value: string;
  label: string;
  detail: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: '387,834',
    label: 'Yearly Impressions',
    detail: '+6,683% vs. prior 365 days',
  },
  {
    value: '89,071',
    label: 'Weekly Impressions',
    detail: 'Past 7 days',
  },
  {
    value: '177,385',
    label: 'Members Reached',
    detail: '93% out-of-network discovery',
  },
  {
    value: '3,151',
    label: 'Social Engagements',
    detail: '3,137+ followers · 1,107 profile views',
  },
];

export interface RankedPost {
  rank: string;
  title: string;
  subtitle?: string;
  impressions: number;
  impressionsLabel: string;
  engagementLabel: string;
  category: 'SQL' | 'Python';
}

export const TOP_POSTS: RankedPost[] = [
  {
    rank: '01',
    title: 'SQL Interview Challenge #03',
    subtitle: '"Two lines of SQL. Four possible answers."',
    impressions: 72644,
    impressionsLabel: '72,644 impressions',
    engagementLabel: '326 engagements',
    category: 'SQL',
  },
  {
    rank: '02',
    title: 'SQL Interview Challenge #06',
    subtitle: '"Spot the bug in this SQL query. You have 10 seconds."',
    impressions: 47549,
    impressionsLabel: '47,549 impressions',
    engagementLabel: '341 engagements',
    category: 'SQL',
  },
  {
    rank: '03',
    title: 'SQL Interview Challenge #08',
    subtitle: '"Spot the bug in this SQL query. It looks harmless. It isn\'t."',
    impressions: 46725,
    impressionsLabel: '46,725 impressions',
    engagementLabel: '277 engagements · 180 comments',
    category: 'SQL',
  },
  {
    rank: '04',
    title: "Python Challenge — Don't Run the Code!",
    impressions: 33885,
    impressionsLabel: '33,885 impressions',
    engagementLabel: '94 comments',
    category: 'Python',
  },
  {
    rank: '05',
    title: 'SQL Interview Challenge #04',
    subtitle: '"A LEFT JOIN should keep every customer. Right?"',
    impressions: 28280,
    impressionsLabel: '28,280 impressions',
    engagementLabel: '101 comments',
    category: 'SQL',
  },
  {
    rank: '06',
    title: 'SQL Interview Challenge #09',
    subtitle: '"Two tables. One query. How many rows will it return?"',
    impressions: 20298,
    impressionsLabel: '20,298 impressions',
    engagementLabel: '204 comments',
    category: 'SQL',
  },
  {
    rank: '07',
    title: 'SQL Interview Challenge #07',
    subtitle: '"Spot the bug in this SQL query. 10 seconds. Go."',
    impressions: 19505,
    impressionsLabel: '19,505 impressions',
    engagementLabel: '98 comments',
    category: 'SQL',
  },
];

export interface SqlChallenge {
  id: string;
  tag: string;
  title: string;
  prompt: string;
  sql: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export const SQL_CHALLENGES: SqlChallenge[] = [
  {
    id: 'challenge-04',
    tag: 'SQL INTERVIEW CHALLENGE #04',
    title: 'A LEFT JOIN should keep every customer. Right?',
    prompt:
      'Customers has 4 rows. Orders has 2 rows (customer_id 1 = shipped, customer_id 2 = cancelled). How many rows return?',
    sql: `SELECT c.id, o.status
FROM Customers c
LEFT JOIN Orders o
  ON c.id = o.customer_id
WHERE o.status = 'shipped';`,
    options: [
      { id: 'a', label: '4 rows (LEFT JOIN keeps all customers)' },
      { id: 'b', label: '1 row (WHERE filters out NULLs after the join)' },
      { id: 'c', label: '2 rows (matching orders only)' },
      { id: 'd', label: 'Syntax error on o.status' },
    ],
    correctId: 'b',
    explanation:
      "WHERE executes after the LEFT JOIN. Unmatched rows have o.status = NULL, which fails o.status = 'shipped' and silently converts the LEFT JOIN into an INNER JOIN.",
  },
  {
    id: 'challenge-03',
    tag: 'SQL INTERVIEW CHALLENGE #03',
    title: 'Two lines of SQL. Four possible answers.',
    prompt: 'Scores(val) contains [10, 20, NULL, 20, 30]. What does this query return?',
    sql: `SELECT COUNT(*), COUNT(val), COUNT(DISTINCT val)
FROM Scores;`,
    options: [
      { id: 'a', label: '5, 5, 4' },
      { id: 'b', label: '5, 4, 3' },
      { id: 'c', label: '4, 4, 3' },
      { id: 'd', label: '5, 4, 4' },
    ],
    correctId: 'b',
    explanation:
      'COUNT(*) counts all rows including NULL (5). COUNT(val) ignores NULLs (4). COUNT(DISTINCT val) ignores NULLs and deduplicates [10, 20, 30] (3).',
  },
];

export interface ExperienceRow {
  type: 'Experience' | 'Simulation' | 'Education';
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

export const EXPERIENCE_ROWS: ExperienceRow[] = [
  {
    type: 'Experience',
    role: 'MIS & Data Analytics Intern',
    organization: 'Trinex Global',
    period: 'Dec 2026 – Feb 2027',
    location: 'Remote',
    bullets: [
      'Delivered daily and recurring MIS reporting workflows with structured data cleaning.',
      'Maintained operational KPI tracking sheets and analytical summaries for stakeholder review.',
    ],
  },
  {
    type: 'Simulation',
    role: 'Data Analytics Job Simulation',
    organization: 'Deloitte Australia (Forage)',
    period: 'Oct 2026',
    location: 'ID: 6ac0d9b9934c474e62adb0e1',
    bullets: [
      'Completed forensic data analysis and executive BI KPI classification tasks modeled on real consulting briefs.',
    ],
  },
  {
    type: 'Experience',
    role: 'Freelance Web Developer',
    organization: 'Fiverr',
    period: '2025 – Present',
    location: 'Remote',
    bullets: [
      'Delivered responsive React, TypeScript, and full-stack web builds with clean UI architecture and deployment.',
    ],
  },
  {
    type: 'Experience',
    role: 'Frontend Developer Intern',
    organization: 'RudraByte Infotech',
    period: 'May 2025 – Jul 2025',
    location: 'Remote, Surat',
    bullets: [
      'Built responsive HTML, CSS, and JavaScript interfaces across client-facing web views.',
      'Strengthened cross-browser debugging and structured UI problem-solving foundations.',
    ],
  },
  {
    type: 'Education',
    role: 'BCA',
    organization: 'ITM (SLS) Baroda University',
    period: '2023 – 2026',
    location: 'CGPA: 8.5',
    bullets: [
      'Bachelor of Computer Applications focused on relational databases, SQL, Python, and software engineering.',
    ],
  },
];

export type CertCategory = 'All' | 'Data & AI' | 'Engineering' | 'Competitions';

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category: Exclude<CertCategory, 'All'>;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'Oct 2026',
    credentialId: '6ac0d9b9934c474e62adb0e1',
    category: 'Data & AI',
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    date: 'Jul 2026',
    category: 'Data & AI',
  },
  {
    title: 'Data Fundamentals',
    issuer: 'IBM',
    date: 'Jul 2026',
    category: 'Data & AI',
  },
  {
    title: 'MongoDB Database',
    issuer: 'Cursalab',
    date: 'Apr 2026',
    credentialId: '6df8d218b4bfdddf56596a5dbe4312e4',
    category: 'Engineering',
  },
  {
    title: 'Google Certifications',
    issuer: 'Google Student Ambassadors (India)',
    date: 'Nov 2025',
    category: 'Data & AI',
  },
  {
    title: 'Full-Stack Development',
    issuer: 'Simplilearn',
    date: 'Oct 2025',
    credentialId: '9232315',
    category: 'Engineering',
  },
  {
    title: 'Pass the Error',
    issuer: 'ITMBU Explora Club',
    date: 'Aug 2024',
    category: 'Competitions',
  },
  {
    title: 'Byte Hunt Season 1',
    issuer: 'ITMBU Explora Club',
    date: 'Feb 2024',
    category: 'Competitions',
  },
  {
    title: 'Code Clash 2k23',
    issuer: 'HEXSOCIETY',
    date: 'Jul 2023',
    category: 'Competitions',
  },
  {
    title: 'C Programming Language',
    issuer: 'Red & White Multimedia Education',
    date: 'Apr 2023',
    category: 'Engineering',
  },
];
