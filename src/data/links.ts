/** Single source of truth for external URLs, shared by every language. */
export const links = {
  email: 'bryancm07@outlook.com',
  linkedin: 'https://www.linkedin.com/in/bryan-carrera-1b9a3a1a9/',
  github: 'https://github.com/BryanCarrera37',
  npm: 'https://www.npmjs.com/~bryancm',
  nuget: 'https://www.nuget.org/profiles/BryanCM',
  efSetCertificate: 'https://cert.efset.org/t3ftrD',
} as const;

const github = (repo: string) => `${links.github}/${repo}`;
const npm = (pkg: string) => `https://www.npmjs.com/package/${pkg}`;
const nuget = (pkg: string) => `https://www.nuget.org/packages/${pkg}`;

/** Registry and repository URLs for every published package. */
export const packageUrls = {
  njUtilities: { registryUrl: npm('@bryancm/nj-utilities'), repoUrl: github('nj-utilities') },
  njEncryption: { registryUrl: npm('@bryancm/nj-encryption'), repoUrl: github('nj-encryption') },
  nestjsDevelopmentPackage: {
    registryUrl: npm('@bryancm/nestjs-development-package'),
    repoUrl: github('NestJS-Development-Package'),
  },
  nestjsJwt: { registryUrl: npm('@bryancm/nestjs-jwt'), repoUrl: github('NestJS-JWT') },
  nestjsEncryption: { registryUrl: npm('@bryancm/nestjs-encryption') },
  securityEncryptionAes: {
    registryUrl: nuget('Security.Encryption.AES'),
    repoUrl: github('Security.Encryption.AES'),
  },
  configurationUtils: {
    registryUrl: nuget('Configuration.Utils'),
    repoUrl: github('Configuration.Utils'),
  },
  messagingUtils: {
    registryUrl: nuget('BryanCM.Messaging.Utils'),
    repoUrl: github('BryanCM.Messaging.Utils'),
  },
  aspNetUtils: { registryUrl: nuget('BryanCM.AspNet.Utils') },
  authzApi: { registryUrl: nuget('Security.Authz.Api') },
} as const;
