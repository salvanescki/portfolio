import type { UiDictionary } from './types';

export const es = {
  site: {
    name: 'Nicolás Salvanescki',
    defaultTitle: 'Nicolás Salvanescki — Desarrollador de Software Full-Stack',
    defaultDescription:
      'Portafolio de Nicolás Salvanescki, desarrollador de software full-stack. Proyectos seleccionados de arquitectura backend, sistemas web, datos e ingeniería de software.',
    skipToContent: 'Saltar al contenido principal',
  },
  nav: {
    home: 'Inicio',
    projects: 'Proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
    ariaLabel: 'Navegación principal',
  },
  hero: {
    viewProjects: 'Ver proyectos',
    contactMe: 'Contacto',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  projects: {
    featuredTitle: 'Proyectos seleccionados',
    featuredSubtitle:
      'Sistemas reales y proyectos de ingeniería seleccionados por su arquitectura, rigor técnico y profundidad de implementación.',
    catalogTitle: 'Proyectos',
    catalogDescription:
      'Catálogo completo de proyectos de software seleccionados, con detalle técnico de arquitectura, stack y decisiones de diseño.',
    viewAll: 'Ver todos los proyectos',
    viewDetails: 'Ver detalle técnico',
    backToCatalog: 'Volver a proyectos',
    emptyState: 'Aún no hay proyectos publicados en el catálogo.',
    repositoryLink: 'Repositorio en GitHub',
    liveDemoLink: 'Demo en vivo',
    overviewTitle: 'Descripción general',
    problemTitle: 'Problema abordado',
    roleTitle: 'Rol y contribución',
    featuresTitle: 'Funcionalidades principales',
    stackTitle: 'Stack tecnológico',
    architectureTitle: 'Arquitectura',
    decisionsTitle: 'Decisiones técnicas relevantes',
    screenshotsTitle: 'Capturas de pantalla',
    linksTitle: 'Enlaces verificados',
  },
  about: {
    title: 'Sobre mí',
    educationTitle: 'Formación',
    interestsTitle: 'Intereses técnicos',
    languagesTitle: 'Idiomas',
  },
  contact: {
    title: 'Contacto',
    description:
      'Podés comunicarte directamente por correo electrónico o revisar mis perfiles profesionales.',
    emailLabel: 'Correo electrónico',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    locationLabel: 'Ubicación',
  },
  languageSwitcher: {
    ariaLabel: 'Cambiar idioma',
    switchToEs: 'Cambiar a español',
    switchToEn: 'Switch to English',
    shortLabelEs: 'ES',
    shortLabelEn: 'EN',
  },
  theme: {
    toggleLabel: 'Cambiar tema visual',
    switchToDark: 'Activar tema oscuro',
    switchToLight: 'Activar tema claro',
  },
  footer: {
    copyright: 'Nicolás Salvanescki. Portafolio de ingeniería de software.',
  },
  notFound: {
    title: 'Página no encontrada',
    heading: '404 — Página no encontrada',
    message:
      'La ruta solicitada no existe o corresponde a un recurso no disponible en el portafolio.',
    backHome: 'Volver al inicio (ES)',
    viewProjects: 'Explorar proyectos (ES)',
  },
} satisfies UiDictionary;
