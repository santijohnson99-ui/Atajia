export const SITE = {
  name: 'Atajia',
  url: 'https://atajia.es',
  tagline: 'Atajos con IA y tecnología para estudiar, trabajar y vivir mejor',
  description:
    'Guías prácticas y sin humo de herramientas tecnológicas y de IA para estudiantes, autónomos y cualquiera que quiera ahorrar tiempo.',
  // Cambia aquí el pseudónimo o nombre de redacción cuando lo decidas.
  author: 'Redacción Atajia',
  email: 'hola@atajia.es',
  // Pega aquí tu ID de editor cuando AdSense te lo dé (formato: ca-pub-XXXXXXXXXXXXXXXX).
  adsenseId: 'ca-pub-8256520147114889',
};

export const SECTIONS = {
  estudiantes: {
    name: 'Estudiantes',
    desc: 'IA y herramientas para estudiar mejor, organizar apuntes y preparar trabajos sin perder el tiempo.',
  },
  negocios: {
    name: 'Autónomos y negocios',
    desc: 'Herramientas digitales, automatización y productividad para autónomos y pequeños negocios.',
  },
  'dia-a-dia': {
    name: 'Día a día',
    desc: 'Trucos de móvil, ordenador, privacidad y uso cotidiano de la IA para todo el mundo.',
  },
} as const;

export type SectionKey = keyof typeof SECTIONS;
