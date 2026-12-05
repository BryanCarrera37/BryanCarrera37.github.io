import { links, packageUrls } from './links';
import type { SiteContent } from './types';

export const es: SiteContent = {
  lang: 'es',
  meta: {
    title: 'Bryan Carrera | Desarrollador de Software Senior y Líder Técnico',
    description:
      'Desarrollador de Software Senior y Líder Técnico de República Dominicana. Backends escalables y aplicaciones web con .NET, NestJS, React y Angular en AWS, además de librerías open source en npm y NuGet.',
  },
  nav: [
    { id: 'about', label: 'Sobre mí' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'open-source', label: 'Open Source' },
    { id: 'skills', label: 'Habilidades' },
    { id: 'credentials', label: 'Educación' },
    { id: 'contact', label: 'Contacto' },
  ],
  hero: {
    greeting: 'Hola, soy',
    name: 'Bryan Carrera',
    headline: 'Desarrollador de Software Senior y Líder Técnico',
    summary:
      'Diseño y construyo backends escalables y aplicaciones web con muchas integraciones usando .NET, NestJS, React y Angular en AWS. Lidero la parte técnica de los proyectos, incluyendo los desarrollados por equipos externos, y comparto librerías reutilizables como open source.',
    location: 'Santo Domingo, República Dominicana · Disponible para trabajo remoto',
    primaryCta: { label: 'Contáctame', href: '#contact' },
    secondaryCta: { label: 'Ver mi trabajo open source', href: '#open-source' },
  },
  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Desarrollo software de forma profesional desde 2022. Pasé del trabajo de front end con Angular al desarrollo full stack y, hoy, al liderazgo técnico. En Grupo Ramos, uno de los grupos de retail más grandes de República Dominicana, soy responsable de la arquitectura, las integraciones entre sistemas y la lógica de negocio de proyectos estratégicos.',
      'Disfruto convertir problemas repetidos en piezas reutilizables y bien documentadas. Por eso publico mis propias librerías en npm y NuGet, con releases automatizados, versionado y READMEs que otros desarrolladores pueden aprovechar rápidamente.',
    ],
    focusAreas: [
      {
        title: 'Desarrollador de Software',
        description:
          'Backends, APIs y microservicios con .NET Core y NestJS, y frontends con React y Angular.',
      },
      {
        title: 'Líder Técnico',
        description:
          'Decisiones de arquitectura, integraciones entre sistemas y supervisión de proyectos desarrollados por equipos externos.',
      },
      {
        title: 'Developer Advocate',
        description:
          'Paquetes open source reutilizables, documentación clara y apoyo para que los compañeros sean productivos rápido.',
      },
    ],
  },
  experience: {
    title: 'Experiencia',
    stackLabel: 'Tecnologías',
    companies: [
      {
        name: 'Grupo Ramos',
        location: 'Santo Domingo, República Dominicana',
        period: 'dic. 2024 – Presente',
        roles: [
          {
            title: 'Desarrollador de Software Senior · Líder Técnico en proyectos',
            period: 'dic. 2024 – Presente',
            highlights: [
              'Líder técnico y responsable de proyectos estratégicos de los que dependen otros sistemas internos, a cargo de las decisiones técnicas, las integraciones con otros sistemas y la lógica de negocio.',
              'Superviso la entrega técnica de proyectos desarrollados por equipos externos (outsourcing), manteniéndolos alineados con la arquitectura, las integraciones y las reglas de negocio de la empresa.',
              'Defino arquitecturas eficientes para aplicaciones escalables y resilientes, desde el backend y los microservicios hasta el frontend.',
              'Integro servicios backend, microservicios y aplicaciones frontend con proveedores de identidad como Keycloak y Microsoft Entra ID.',
              'Colaborador clave en la adopción de RabbitMQ: comunicación asíncrona entre microservicios con los patrones RPC, routing y dead letter.',
              'Participo en la creación de librerías y paquetes compartidos para aplicaciones .NET y Node.js, distribuidos con Azure Artifacts.',
              'Trabajo en equipos Agile, entregando nuevas aplicaciones a usuarios internos y externos y manteniendo las existentes en múltiples tecnologías.',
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
        location: 'Distrito Nacional, República Dominicana',
        period: 'mar. 2022 – nov. 2024',
        roles: [
          {
            title: 'Líder de Equipo · Desarrollador Full Stack',
            period: 'jun. 2023 – nov. 2024',
            highlights: [
              'Lideré un equipo de desarrollo durante todo el ciclo de vida del software, asegurando que los productos llegaran a los usuarios probados y totalmente funcionales.',
              'Construí integraciones con Salesforce y SAP, y APIs para que otras aplicaciones consumieran la funcionalidad del negocio.',
              'Creé librerías compartidas para centralizar funcionalidades comunes entre aplicaciones.',
              'Desarrollé la impresión de etiquetas en impresoras Zebra y Monarch, la generación de PDF y la impresión en impresoras térmicas de recibos.',
              'Migré funcionalidades de sistemas antiguos a tecnologías modernas y optimizadas.',
            ],
          },
          {
            title: 'Desarrollador Full Stack',
            period: 'mar. 2022 – jun. 2023',
            highlights: [
              'Desarrollé aplicaciones internas y servicios de automatización que facilitaron las integraciones.',
              'Escribí pruebas unitarias con Jest y ayudé a los nuevos miembros a integrarse a los proyectos y al trabajo diario.',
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
        location: 'República Dominicana',
        period: 'jun. 2022 – nov. 2022',
        roles: [
          {
            title: 'Desarrollador Front End',
            period: 'jun. 2022 – nov. 2022',
            highlights: [
              'Construí el frontend de una plataforma de venta de boletos en línea para los juegos de béisbol de los Tigres del Licey, consumiendo una API REST.',
              'Diseñé la UI y la UX, participé en reuniones para definir las funcionalidades del usuario y colaboré en algunas funcionalidades del backend.',
            ],
          },
        ],
        stack: ['Angular', 'NestJS', 'MySQL', 'Docker', 'Socket.io', 'ClickUp'],
      },
      {
        name: 'INFOTEP',
        location: 'República Dominicana',
        period: 'ene. 2022 – mar. 2022',
        roles: [
          {
            title: 'Pasante de Desarrollo de Software',
            period: 'ene. 2022 – mar. 2022',
            highlights: [
              'Levanté requerimientos, creé diseños y elaboré documentación para los interesados.',
              'Participé en reuniones con los interesados para definir las tecnologías, la infraestructura y los diseños a implementar.',
            ],
          },
        ],
        stack: [],
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      {
        name: 'Lenguajes y frameworks',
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
        name: 'Arquitectura e integración',
        items: [
          'Microservicios',
          'APIs REST',
          'RabbitMQ (RPC, routing, dead letter)',
          'Keycloak',
          'Microsoft Entra ID',
          'Integraciones con Salesforce y SAP',
        ],
      },
      {
        name: 'Nube y DevOps',
        items: [
          'AWS: S3, SQS, SNS, API Gateway, CloudFront, CloudWatch',
          'Docker',
          'GitHub Actions',
          'Azure Artifacts',
          'Publicación en npm y NuGet',
          'PM2',
        ],
      },
      {
        name: 'Datos y pruebas',
        items: ['PostgreSQL', 'MySQL', 'Oracle SQL Developer', 'Jest'],
      },
      {
        name: 'Liderazgo y prácticas',
        items: [
          'Liderazgo técnico',
          'Supervisión de equipos externos',
          'Agile / Scrum',
          'Versionado semántico',
          'Conventional commits',
          'Documentación técnica',
        ],
      },
      {
        name: 'Herramientas',
        items: ['Git y GitHub', 'Jira', 'Notion', 'ClickUp', 'Umbraco CMS'],
      },
    ],
  },
  openSource: {
    title: 'Open source',
    intro:
      'Librerías que uso en proyectos reales y publico para todos. Cada una incluye documentación, releases versionados y pipelines automatizados.',
    repoLabel: 'Código',
    registryLabel: 'Paquete',
    groups: [
      {
        ecosystem: 'npm · Node.js y NestJS',
        profile: { label: 'Ver perfil de npm', href: links.npm },
        packages: [
          {
            name: '@bryancm/nj-utilities',
            description:
              'Colección de funciones utilitarias para JavaScript y Node.js que simplifican tareas comunes y mejoran la legibilidad.',
            ...packageUrls.njUtilities,
          },
          {
            name: '@bryancm/nj-encryption',
            description:
              'Encriptación (bcrypt) y operaciones de codificación y decodificación en varios formatos: base64, binario, hexadecimal y más.',
            ...packageUrls.njEncryption,
          },
          {
            name: '@bryancm/nestjs-development-package',
            description:
              'Helpers, interfaces y piezas comunes para proyectos NestJS.',
            ...packageUrls.nestjsDevelopmentPackage,
          },
          {
            name: '@bryancm/nestjs-jwt',
            description:
              'Funciones para implementar autenticación Bearer en aplicaciones NestJS.',
            ...packageUrls.nestjsJwt,
          },
          {
            name: '@bryancm/nestjs-encryption',
            description:
              'Acciones de encriptación y comparación de valores encriptados para NestJS.',
            ...packageUrls.nestjsEncryption,
          },
        ],
      },
      {
        ecosystem: 'NuGet · .NET',
        profile: { label: 'Ver perfil de NuGet', href: links.nuget },
        packages: [
          {
            name: 'Security.Encryption.AES',
            description:
              'Encripta y desencripta valores con el cifrado de bloques simétrico AES.',
            ...packageUrls.securityEncryptionAes,
          },
          {
            name: 'Configuration.Utils',
            description:
              'Valida la configuración de la aplicación para detectar de inmediato una sección o un campo obligatorio sin definir.',
            ...packageUrls.configurationUtils,
          },
          {
            name: 'BryanCM.Messaging.Utils',
            description:
              'Helpers para trabajar con RabbitMQ, con clases listas para patrones como dead-lettering.',
            ...packageUrls.messagingUtils,
          },
          {
            name: 'Security.Authz.Api',
            description:
              'Configura la autorización rápidamente, requiriendo solo un proveedor de identidad.',
            ...packageUrls.authzApi,
          },
          {
            name: 'BryanCM.AspNet.Utils',
            description: 'Utilidades de propósito general para proyectos ASP.NET.',
            ...packageUrls.aspNetUtils,
          },
        ],
      },
    ],
  },
  credentials: {
    title: 'Educación y certificaciones',
    educationTitle: 'Educación',
    certificationsTitle: 'Certificaciones',
    education: [
      {
        name: 'Ingeniería de Software',
        issuer: 'Universidad del Caribe',
        date: 'En curso',
      },
      {
        name: 'Técnico en Diseño y Desarrollo de Aplicaciones',
        issuer: 'INFOTEP',
        date: '2022',
      },
    ],
    certifications: [
      {
        name: 'Certificado de inglés EF SET: B2 Intermedio alto (55/100)',
        issuer: 'EF Standard English Test',
        date: 'jun. 2023',
        detail: 'Lectura: C1 Avanzado · Comprensión auditiva: B1 Intermedio',
        href: links.efSetCertificate,
      },
    ],
  },
  contact: {
    title: 'Trabajemos juntos',
    text: 'Estoy abierto a oportunidades remotas como Desarrollador de Software, Líder Técnico o Developer Advocate. La mejor forma de contactarme es por correo o LinkedIn.',
    emailLabel: 'Correo',
    email: links.email,
    links: [
      { label: 'LinkedIn', href: links.linkedin },
      { label: 'GitHub', href: links.github },
      { label: 'npm', href: links.npm },
      { label: 'NuGet', href: links.nuget },
    ],
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    switchLanguage: 'Switch to English',
    viewCredential: 'Ver credencial',
    footerNote: 'Hecho con Astro y alojado en GitHub Pages.',
  },
};
