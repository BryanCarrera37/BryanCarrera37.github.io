/** Shape of every piece of copy on the site. One object per language (see en.ts / es.ts). */

export interface NavItem {
  /** Matches the `id` of a section on the page. */
  id: string;
  label: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface Hero {
  greeting: string;
  name: string;
  headline: string;
  summary: string;
  location: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface About {
  title: string;
  paragraphs: string[];
  focusAreas: FocusArea[];
}

export interface Role {
  title: string;
  period: string;
  highlights: string[];
}

export interface Company {
  name: string;
  location: string;
  period: string;
  roles: Role[];
  stack: string[];
}

export interface Experience {
  title: string;
  stackLabel: string;
  companies: Company[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Skills {
  title: string;
  groups: SkillGroup[];
}

export interface PackageInfo {
  name: string;
  description: string;
  /** Page of the package in its registry (npm or NuGet). */
  registryUrl: string;
  /** Source repository, when it is public. */
  repoUrl?: string;
}

export interface PackageGroup {
  ecosystem: string;
  profile: LinkItem;
  packages: PackageInfo[];
}

export interface OpenSource {
  title: string;
  intro: string;
  repoLabel: string;
  registryLabel: string;
  groups: PackageGroup[];
}

export interface CredentialItem {
  name: string;
  issuer: string;
  /** Free-form status or date, e.g. "In progress" or "Jun 2023". */
  date: string;
  detail?: string;
  href?: string;
}

export interface Credentials {
  title: string;
  educationTitle: string;
  certificationsTitle: string;
  education: CredentialItem[];
  certifications: CredentialItem[];
}

export interface Contact {
  title: string;
  text: string;
  emailLabel: string;
  email: string;
  links: LinkItem[];
}

export interface Ui {
  skipToContent: string;
  switchLanguage: string;
  viewCredential: string;
  footerNote: string;
}

export interface SiteContent {
  lang: string;
  meta: { title: string; description: string };
  nav: NavItem[];
  hero: Hero;
  about: About;
  experience: Experience;
  skills: Skills;
  openSource: OpenSource;
  credentials: Credentials;
  contact: Contact;
  ui: Ui;
}
