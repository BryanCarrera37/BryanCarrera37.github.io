import { links, packageUrls } from './links';
import type { SiteContent } from './types';

export const en: SiteContent = {
  lang: 'en',
  meta: {
    title: 'Bryan Carrera | Senior Software Developer & Technical Lead',
    description:
      'Senior Software Developer and Technical Lead from the Dominican Republic. Scalable back ends and web apps with .NET, NestJS, React and Angular on AWS, plus open source libraries on npm and NuGet.',
  },
  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'open-source', label: 'Open Source' },
    { id: 'skills', label: 'Skills' },
    { id: 'credentials', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  hero: {
    greeting: 'Hi, I am',
    name: 'Bryan Carrera',
    headline: 'Senior Software Developer & Technical Lead',
    summary:
      'I design and build scalable, integration-heavy back ends and web applications with .NET, NestJS, React and Angular on AWS. I lead the technical side of projects, including work delivered by external teams, and I share reusable libraries as open source.',
    location: 'Santo Domingo, Dominican Republic · Open to remote work',
    primaryCta: { label: 'Get in touch', href: '#contact' },
    secondaryCta: { label: 'See my open source work', href: '#open-source' },
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I have been building software professionally since 2022, moving from front-end work in Angular to full stack development and, today, technical leadership. At Grupo Ramos, one of the largest retail groups in the Dominican Republic, I am responsible for architecture, system integrations and business logic across strategic projects.',
      'I enjoy turning repeated problems into well-documented, reusable building blocks. That is why I publish my own libraries on npm and NuGet, with automated releases, versioning and READMEs that other developers can pick up quickly.',
    ],
    focusAreas: [
      {
        title: 'Software Developer',
        description:
          'Back ends, APIs and microservices with .NET Core and NestJS, and front ends with React and Angular.',
      },
      {
        title: 'Technical Leader',
        description:
          'Architecture decisions, integrations between systems, and supervision of projects built by outsourced teams.',
      },
      {
        title: 'Developer Advocate',
        description:
          'Reusable open source packages, clear documentation, and helping teammates become productive fast.',
      },
    ],
  },
  experience: {
    title: 'Experience',
    stackLabel: 'Technologies',
    companies: [
      {
        name: 'Grupo Ramos',
        location: 'Santo Domingo, Dominican Republic',
        period: 'Dec 2024 – Present',
        roles: [
          {
            title: 'Senior Software Developer · Technical Lead on projects',
            period: 'Dec 2024 – Present',
            highlights: [
              'Technical leader and project lead for strategic initiatives that other internal systems depend on, owning technical decisions, integrations with other systems and business logic.',
              'Supervise the technical delivery of projects developed by external (outsourced) teams, keeping them aligned with the company architecture, integrations and business rules.',
              'Define efficient architectures for scalable and resilient applications, from back end and microservices to front end.',
              'Integrate back-end services, microservices and front-end apps with identity providers such as Keycloak and Microsoft Entra ID.',
              'Key contributor to the adoption of RabbitMQ: asynchronous communication between microservices with RPC, routing and dead-letter queue patterns.',
              'Help create shared libraries and packages for .NET and Node.js applications, distributed through Azure Artifacts.',
              'Work in Agile teams, delivering new applications to internal and external users and maintaining existing ones across multiple technologies.',
            ],
          },
        ],
        stack: [
          '.NET Core',
          'NestJS',
          'React',
          'PostgreSQL',
          'AWS (S3, SQS, SNS, API Gateway, CloudFront, CloudWatch)',
          'RabbitMQ',
          'Keycloak',
          'Microsoft Entra ID',
          'Umbraco',
          'Azure Artifacts',
        ],
      },
      {
        name: 'Plaza Lama',
        location: 'Distrito Nacional, Dominican Republic',
        period: 'Mar 2022 – Nov 2024',
        roles: [
          {
            title: 'Team Lead Full Stack Developer',
            period: 'Jun 2023 – Nov 2024',
            highlights: [
              'Led a software development team through the full software lifecycle, making sure products reached users tested and fully functional.',
              'Built integrations with Salesforce and SAP, and APIs that let other applications consume business functionality.',
              'Created shared libraries to centralize common functionality across applications.',
              'Developed label printing for Zebra and Monarch printers, PDF generation, and thermal receipt printing.',
              'Migrated functionality from legacy systems to modern, optimized technologies.',
            ],
          },
          {
            title: 'Full Stack Developer',
            period: 'Mar 2022 – Jun 2023',
            highlights: [
              'Developed internal applications and automation services that made integrations easy.',
              'Wrote unit tests with Jest and helped new team members join projects and work smoothly day to day.',
            ],
          },
        ],
        stack: [
          'NestJS',
          'Angular',
          'Angular Material',
          'PrimeNG',
          'Jest',
          'CodeIgniter (PHP)',
          'MySQL',
          'Oracle SQL Developer',
          'Docker',
          'PM2',
          'Jira',
          'Notion',
        ],
      },
      {
        name: 'Freelance · Licey Ticket',
        location: 'Dominican Republic',
        period: 'Jun 2022 – Nov 2022',
        roles: [
          {
            title: 'Front-End Developer',
            period: 'Jun 2022 – Nov 2022',
            highlights: [
              'Built the front end of an online ticketing platform for Tigres del Licey baseball games, consuming a REST API.',
              'Designed the UI and UX, joined meetings to define user functionality, and contributed to some back-end features.',
            ],
          },
        ],
        stack: ['Angular', 'NestJS', 'MySQL', 'Docker', 'Socket.io', 'ClickUp'],
      },
      {
        name: 'INFOTEP',
        location: 'Dominican Republic',
        period: 'Jan 2022 – Mar 2022',
        roles: [
          {
            title: 'Software Development Intern',
            period: 'Jan 2022 – Mar 2022',
            highlights: [
              'Gathered requirements, created designs and wrote documentation for stakeholders.',
              'Joined stakeholder meetings to define the technologies, infrastructure and designs to implement.',
            ],
          },
        ],
        stack: [],
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      {
        name: 'Languages & frameworks',
        items: [
          'C# / .NET Core',
          'TypeScript / Node.js',
          'NestJS',
          'Express',
          'React',
          'Angular',
          'PHP (CodeIgniter)',
          'HTML, CSS / SCSS',
        ],
      },
      {
        name: 'Architecture & integration',
        items: [
          'Microservices',
          'REST APIs',
          'RabbitMQ (RPC, routing, dead-letter)',
          'Keycloak',
          'Microsoft Entra ID',
          'Salesforce & SAP integrations',
        ],
      },
      {
        name: 'Cloud & DevOps',
        items: [
          'AWS: S3, SQS, SNS, API Gateway, CloudFront, CloudWatch',
          'Docker',
          'GitHub Actions',
          'Azure Artifacts',
          'npm & NuGet publishing',
          'PM2',
        ],
      },
      {
        name: 'Data & testing',
        items: ['PostgreSQL', 'MySQL', 'Oracle SQL Developer', 'Jest'],
      },
      {
        name: 'Leadership & practices',
        items: [
          'Technical leadership',
          'Supervision of external teams',
          'Agile / Scrum',
          'Semantic versioning',
          'Conventional commits',
          'Technical documentation',
        ],
      },
      {
        name: 'Tools',
        items: ['Git & GitHub', 'Jira', 'Notion', 'ClickUp', 'Umbraco CMS'],
      },
    ],
  },
  openSource: {
    title: 'Open source',
    intro:
      'Libraries I use in real projects and publish for everyone. Each one ships with documentation, versioned releases and automated pipelines.',
    repoLabel: 'Source',
    registryLabel: 'Package',
    groups: [
      {
        ecosystem: 'npm · Node.js & NestJS',
        profile: { label: 'View npm profile', href: links.npm },
        packages: [
          {
            name: '@bryancm/nj-utilities',
            description:
              'Collection of utility functions for JavaScript and Node.js to simplify common tasks and improve readability.',
            ...packageUrls.njUtilities,
          },
          {
            name: '@bryancm/nj-encryption',
            description:
              'Encryption (bcrypt) plus encode and decode operations in several formats: base64, binary, hexadecimal and more.',
            ...packageUrls.njEncryption,
          },
          {
            name: '@bryancm/nestjs-development-package',
            description:
              'Helpers, interfaces and common building blocks for NestJS projects.',
            ...packageUrls.nestjsDevelopmentPackage,
          },
          {
            name: '@bryancm/nestjs-jwt',
            description: 'Functions to implement Bearer authentication in NestJS applications.',
            ...packageUrls.nestjsJwt,
          },
          {
            name: '@bryancm/nestjs-encryption',
            description: 'Encryption actions and matching of encrypted values for NestJS.',
            ...packageUrls.nestjsEncryption,
          },
        ],
      },
      {
        ecosystem: 'NuGet · .NET',
        profile: { label: 'View NuGet profile', href: links.nuget },
        packages: [
          {
            name: 'Security.Encryption.AES',
            description: 'Encrypts and decrypts values with the AES symmetric block cipher.',
            ...packageUrls.securityEncryptionAes,
          },
          {
            name: 'Configuration.Utils',
            description:
              'Validates application configuration so a missing section or required field is detected immediately.',
            ...packageUrls.configurationUtils,
          },
          {
            name: 'BryanCM.Messaging.Utils',
            description:
              'Helpers for working with RabbitMQ, with pre-built classes for patterns such as dead-lettering.',
            ...packageUrls.messagingUtils,
          },
          {
            name: 'Security.Authz.Api',
            description:
              'Configures authorization quickly, requiring only an identity provider.',
            ...packageUrls.authzApi,
          },
          {
            name: 'BryanCM.AspNet.Utils',
            description: 'General-purpose utilities for ASP.NET projects.',
            ...packageUrls.aspNetUtils,
          },
        ],
      },
    ],
  },
  credentials: {
    title: 'Education & certifications',
    educationTitle: 'Education',
    certificationsTitle: 'Certifications',
    education: [
      {
        name: 'Software Engineering',
        issuer: 'Universidad del Caribe',
        date: 'In progress',
      },
      {
        name: 'Application Design and Development Technician',
        issuer: 'INFOTEP',
        date: '2022',
      },
    ],
    certifications: [
      {
        name: 'EF SET English Certificate: B2 Upper Intermediate (55/100)',
        issuer: 'EF Standard English Test',
        date: 'Jun 2023',
        detail: 'Reading: C1 Advanced · Listening: B1 Intermediate',
        href: links.efSetCertificate,
      },
    ],
  },
  contact: {
    title: 'Let’s work together',
    text: 'I am open to remote opportunities as a Software Developer, Technical Lead or Developer Advocate. The best way to reach me is by email or LinkedIn.',
    emailLabel: 'Email',
    email: links.email,
    links: [
      { label: 'LinkedIn', href: links.linkedin },
      { label: 'GitHub', href: links.github },
      { label: 'npm', href: links.npm },
      { label: 'NuGet', href: links.nuget },
    ],
  },
  ui: {
    skipToContent: 'Skip to content',
    switchLanguage: 'Cambiar a español',
    viewCredential: 'View credential',
    footerNote: 'Built with Astro and hosted on GitHub Pages.',
  },
};
