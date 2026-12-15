import type { UiDictionary } from './types';

export const en = {
  site: {
    name: 'Nicolás Salvanescki',
    defaultTitle: 'Nicolás Salvanescki — Full-Stack Software Developer',
    defaultDescription:
      'Portfolio of Nicolás Salvanescki, full-stack software developer. Curated software engineering projects across backend architecture, web applications, and data systems.',
    skipToContent: 'Skip to main content',
  },
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    ariaLabel: 'Primary navigation',
  },
  hero: {
    viewProjects: 'View projects',
    contactMe: 'Contact',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  projects: {
    featuredTitle: 'Featured projects',
    featuredSubtitle:
      'Real software engineering projects selected for architectural depth, technical rigor, and implementation quality.',
    catalogTitle: 'Projects',
    catalogDescription:
      'Complete curated catalog of software engineering projects with verified architecture, stack, and design decisions.',
    viewAll: 'View all projects',
    viewDetails: 'View technical details',
    backToCatalog: 'Back to projects',
    emptyState: 'No published projects are currently available in the catalog.',
    repositoryLink: 'GitHub Repository',
    liveDemoLink: 'Live Demo',
    overviewTitle: 'Overview',
    problemTitle: 'Problem addressed',
    roleTitle: 'Role & contribution',
    featuresTitle: 'Main features',
    stackTitle: 'Technology stack',
    architectureTitle: 'Architecture',
    decisionsTitle: 'Key technical decisions',
    screenshotsTitle: 'Screenshots',
    linksTitle: 'Verified links',
  },
  about: {
    title: 'About',
    educationTitle: 'Education',
    interestsTitle: 'Technical interests',
    languagesTitle: 'Languages',
  },
  contact: {
    title: 'Contact',
    description:
      'Reach out directly via email or explore my professional profiles.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    locationLabel: 'Location',
  },
  languageSwitcher: {
    ariaLabel: 'Switch language',
    switchToEs: 'Cambiar a español',
    switchToEn: 'Switch to English',
    shortLabelEs: 'ES',
    shortLabelEn: 'EN',
  },
  theme: {
    toggleLabel: 'Toggle color theme',
    switchToDark: 'Switch to dark theme',
    switchToLight: 'Switch to light theme',
  },
  footer: {
    copyright: 'Nicolás Salvanescki. Software engineering portfolio.',
  },
  notFound: {
    title: 'Page not found',
    heading: '404 — Page not found',
    message:
      'The requested route does not exist or refers to a resource not available in this portfolio.',
    backHome: 'Back to home (EN)',
    viewProjects: 'Browse projects (EN)',
  },
} satisfies UiDictionary;
