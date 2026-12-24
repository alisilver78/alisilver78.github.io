import type { CVData } from './types'

export const cvEn: CVData = {
  name: 'Alireza Mohammad Gholizadegan',
  role: 'Software Engineer | Backend Engineer',
  location: 'Tehran / Ardabil, Iran',
  availability: 'Available for remote work',
  statement: 'Focused on building reliable backend services with Go.',
  summary:
    'Senior backend engineer and team lead with experience since 2022 building Go services for financial, telecom and municipal platforms. Skilled in distributed systems, event-driven services and database performance. Leads cross-functional delivery while contributing directly to architecture and implementation.',
  focusAreas: ['Go', 'Full-Stack', 'Frontend', 'AI-Assisted Development'],
  roles: [
    {
      company: 'AEC',
      title: 'Backend Team Lead and Senior Software Engineer',
      period: 'Dec 2022 – Present',
      note: 'Primary employment',
      projects: [
        {
          name: 'Mashhad Municipality | Smart city platforms',
          bullets: [
            'Currently lead technical delivery across all Mashhad municipal smart city projects, including the Citizen App (Shahreman), Citizens’ Club, IPG, merchant and wallet platforms.',
            'Led delivery of the City Super App for approximately one year, coordinating engineering, product, design, accounting and QA leads.',
            'Manage sprint planning, architecture reviews, mentoring and stakeholder requirements while contributing to implementation. Previously managed developers on the Mashhad and Yazd Citizens’ Club projects for approximately two years.',
          ],
        },
        {
          name: 'Irancell | Websites and backend systems',
          bullets: [
            'Delivered a major backend redesign in approximately three months against an original 12-month plan.',
            'Improved reliability of Redis-backed processing through retries.',
          ],
        },
        {
          name: 'Mobinnet | Websites and backend systems',
          bullets: [
            'Headed the backend team responsible for the website and its related backend systems, including Landing Maker and Form Maker.',
            'Led work on an Elasticsearch-based search service shared across projects, especially the website, Landing Maker and Form Maker.',
            'Refactored Form Maker backend components, improving throughput by approximately 350% and helping maintain 99.99% uptime over two years.',
          ],
        },
        {
          name: 'Mobinnet | B2B customer self-service',
          bullets: [
            'Reworked telecom data synchronization with SQL-side pivots and keyset pagination in batches of 1,000 rows.',
            'Optimized MongoDB writes using memoization, Redis-backed RabbitMQ batching and unordered bulk writes. Performance tests processed over 44,000 node upserts in under four minutes.',
            'Improved synchronization reliability with failure tracking, exponential backoff, reconciliation and integration tests.',
          ],
        },
        {
          name: 'Maadiran Group | Customer platforms and websites',
          bullets: [
            'Contributed to the customer club, multiple websites and an Elasticsearch-based search service.',
            'Served as backend lead on some of the group’s projects.',
          ],
        },
        {
          name: 'SafePay | Financial and wallet platform',
          bullets: [
            'Developed Go services using Fiber, Echo, gRPC, MySQL, MongoDB, Redis and Kafka.',
            'Built a runtime configuration subsystem with metadata-driven settings, Redis caching, optimistic locking and audit logging.',
            'Improved API data isolation, added Redis caching for dashboard KPIs and integrated dependency reporting into CI.',
          ],
        },
        {
          name: 'Early projects | Websites, streaming platforms and services',
          bullets: [
            'Built the backend for the XVision, TCL and Goldiran websites.',
            'Developed the backend for the Moodio streaming platform and for Wemeto, a streaming, ticket and album selling platform.',
            'Built the Mobinnet shortlink service.',
          ],
        },
      ],
    },
    {
      company: 'NPG',
      title: 'Founding Team Member and Backend Engineer',
      period: '2026 – Present',
      projects: [
        {
          name: 'Events | Startup project',
          bullets: [
            'Designed backend services using Go, Fiber, PostgreSQL and GORM.',
            'Implemented transactional workflows with validation.',
            'Built Angular administration interfaces with localization and right-to-left support.',
            'Defined frontend and backend integration contracts for the product.',
          ],
        },
      ],
    },
    {
      company: 'SternX',
      title: 'Independent Contractor, Backend Engineer',
      period: 'Jan 2026 – Jun 2026',
      note: 'Part-time freelance alongside AEC',
      bullets: [
        'Contributed to centralized backend services for a device-management platform supporting Windows, Linux, iOS and Android.',
        'Independently built a central administration application for managing company software projects.',
        'Developed a centralized log-management platform using RabbitMQ and Kafka, integrating with an external monitoring partner.',
      ],
    },
    {
      company: 'Davilo',
      title: 'Backend and Full-Stack Developer, Freelance',
      period: 'Mar 2026 – Apr 2026',
      bullets: [
        'Developed Go backend services for the mobile application and administration panel.',
        'Built the web administration panel using React and Next.js.',
      ],
    },
  ],
  skillGroups: [
    {
      name: 'Backend',
      items: [
        'Go',
        'Fiber',
        'Echo',
        'gRPC',
        'REST APIs',
        'WebSockets',
        'Microservices',
        'Domain-driven design',
        'Hexagonal architecture',
      ],
    },
    {
      name: 'Data and messaging',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Kafka', 'RabbitMQ'],
    },
    {
      name: 'Infrastructure',
      items: ['Docker', 'Linux', 'Nginx', 'Apache', 'Rancher', 'CI/CD platforms', 'Drone', 'SonarQube'],
    },
    {
      name: 'Frontend and mobile web',
      items: ['Angular', 'React', 'Next.js', 'JavaScript', 'PWA'],
    },
    {
      name: 'Additional languages (earlier and academic work)',
      items: ['C', 'C++', 'C#', 'Java'],
    },
  ],
  stackNodes: [
    { id: 'go', label: 'Go', group: 'service' },
    { id: 'fiber-echo', label: 'Fiber & Echo', group: 'service' },
    { id: 'grpc', label: 'gRPC', group: 'service' },
    { id: 'kafka', label: 'Kafka', group: 'messaging' },
    { id: 'rabbitmq', label: 'RabbitMQ', group: 'messaging' },
    { id: 'redis', label: 'Redis', group: 'cache' },
    { id: 'postgresql', label: 'PostgreSQL', group: 'data' },
    { id: 'mysql', label: 'MySQL', group: 'data' },
    { id: 'mongodb', label: 'MongoDB', group: 'data' },
    { id: 'elasticsearch', label: 'Elasticsearch', group: 'data' },
  ],
  education: [
    {
      school: 'Payame Noor University',
      period: '2023',
      degree: "Bachelor's Degree in Computer Engineering, Software and Network | Ardabil, Iran",
    },
  ],
  recognition: [
    'Certificate of Appreciation, MTN Irancell.',
    'Internal company awards for engineering performance and contributions.',
  ],
  contact: {
    email: 'alireza.mg.g@gmail.com',
    phone: '+98 935 889 8309',
    linkedin: 'https://www.linkedin.com/in/alireza-gholizadean/',
    github: 'https://github.com/alisilver78',
  },
  pdfLabel: 'Download PDF',
  printLabel: 'Print CV',
  nav: {
    about: 'About',
    experience: 'Experience',
    stack: 'Systems',
    contact: 'Contact',
  },
}
