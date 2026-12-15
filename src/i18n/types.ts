export interface UiDictionary {
  site: {
    name: string;
    defaultTitle: string;
    defaultDescription: string;
    skipToContent: string;
  };
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    ariaLabel: string;
  };
  hero: {
    viewProjects: string;
    contactMe: string;
    githubLabel: string;
    linkedinLabel: string;
  };
  projects: {
    featuredTitle: string;
    featuredSubtitle: string;
    catalogTitle: string;
    catalogDescription: string;
    viewAll: string;
    viewDetails: string;
    backToCatalog: string;
    emptyState: string;
    repositoryLink: string;
    liveDemoLink: string;
    overviewTitle: string;
    problemTitle: string;
    roleTitle: string;
    featuresTitle: string;
    stackTitle: string;
    architectureTitle: string;
    decisionsTitle: string;
    screenshotsTitle: string;
    linksTitle: string;
  };
  about: {
    title: string;
    educationTitle: string;
    interestsTitle: string;
    languagesTitle: string;
  };
  contact: {
    title: string;
    description: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    locationLabel: string;
  };
  languageSwitcher: {
    ariaLabel: string;
    switchToEs: string;
    switchToEn: string;
    shortLabelEs: string;
    shortLabelEn: string;
  };
  theme: {
    toggleLabel: string;
    switchToDark: string;
    switchToLight: string;
  };
  footer: {
    copyright: string;
  };
  notFound: {
    title: string;
    heading: string;
    message: string;
    backHome: string;
    viewProjects: string;
  };
}
