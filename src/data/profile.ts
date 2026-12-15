import type { DeveloperProfile } from '../utils/schemas';

export const developerProfile: DeveloperProfile = {
  name: 'Nicolás Salvanescki',
  roleTitle: {
    es: 'Desarrollador de Software Full-Stack',
    en: 'Full-Stack Software Developer',
  },
  heroCopy: {
    es: 'Desarrollador de software full-stack con perfil generalista y sólida base en matemáticas y ciencias de la computación. Construyo sistemas web, APIs y herramientas de datos priorizando arquitectura limpia, rigor técnico y confiabilidad.',
    en: 'Generalist full-stack software developer with strong foundations in mathematics and computer science. I build web applications, APIs, and data-driven systems with a focus on clean architecture, technical rigor, and reliability.',
  },
  about: {
    intro: {
      es: 'Disfruto resolver problemas de punta a punta —desde el diseño de arquitectura backend y modelado de datos hasta interfaces claras y mantenibles— apoyándome en fundamentos matemáticos y algorítmicos, entornos Linux y flujos de desarrollo asistidos por IA.',
      en: 'I enjoy solving problems end to end—from backend architecture and data modeling to clean, maintainable interfaces—grounded in mathematical and algorithmic fundamentals, Linux environments, and AI-assisted development workflows.',
    },
    education: {
      es: 'Universidad Nacional de Quilmes (UNQ) — Tecnicatura Universitaria en Programación Informática (carrera de 4 años, a 2 materias de recibirme) y Licenciatura en Informática (en curso).',
      en: 'Universidad Nacional de Quilmes (UNQ) — University Technical Degree in Computer Programming (4-year degree, 2 subjects remaining to graduate) and B.S. in Computer Science (in progress).',
    },
    interests: {
      es: [
        'Desarrollo Full-Stack y Arquitectura de Software',
        'Matemáticas Aplicadas y Algoritmos',
        'Ciencia de Datos, Machine Learning y Deep Learning',
        'Programación Funcional',
        'Linux y Flujos de Desarrollo Asistidos por IA',
      ],
      en: [
        'Full-Stack Engineering & Software Architecture',
        'Applied Mathematics & Algorithms',
        'Data Science, Machine Learning & Deep Learning',
        'Functional Programming',
        'Linux & AI-Assisted Development Workflows',
      ],
    },
    languages: {
      es: ['Español (Nativo)', 'Inglés (B2)'],
      en: ['Spanish (Native)', 'English (B2)'],
    },
  },
  contact: {
    emails: ['nicolas_salvanescki@hotmail.com', 'salvanescki.unq@gmail.com'],
    githubUrl: 'https://github.com/salvanescki',
    linkedinUrl: 'https://www.linkedin.com/in/salvanesckinicolas/',
    location: {
      es: 'Buenos Aires, Argentina',
      en: 'Buenos Aires, Argentina',
    },
  },
};
