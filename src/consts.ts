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
    short: 'Estudiantes',
    who: 'Soy estudiante',
    hint: 'PDF, examen, apuntes…',
    color: '#1F5BD6',
    tint: '#E9F0FD',
    summary: 'Estudiar, organizar apuntes y preparar trabajos.',
    desc: 'IA y herramientas para estudiar mejor, organizar apuntes y preparar trabajos sin perder el tiempo.',
  },
  negocios: {
    name: 'Autónomos y negocios',
    short: 'Negocios',
    who: 'Tengo un negocio',
    hint: 'correo, web, copias…',
    color: '#007A50',
    tint: '#E4F4EC',
    summary: 'Clientes, correo, automatización y seguridad.',
    desc: 'Herramientas digitales, automatización y productividad para autónomos y pequeños negocios.',
  },
  'dia-a-dia': {
    name: 'Día a día',
    short: 'Día a día',
    who: 'Para mi día a día',
    hint: 'móvil, fotos, contraseñas…',
    color: '#6D3FD1',
    tint: '#F1ECFC',
    summary: 'Móvil, ordenador, privacidad e IA para todo el mundo.',
    desc: 'Trucos de móvil, ordenador, privacidad y uso cotidiano de la IA para todo el mundo.',
  },
} as const;

// Selección editorial para la portada ("Empieza por aquí"). El primero sale destacado.
export const FEATURED = [
  'ia-para-estudiar-metodo-5-pasos',
  'como-escribir-buenos-prompts',
  'tareas-autonomo-automatizar-ia',
  'como-detectar-correo-sms-fraudulento-phishing',
  'resumir-pdf-largo-con-ia',
];

// Accesos rápidos bajo el buscador de la portada.
export const QUICK = [
  { label: 'Resumir un PDF', slug: 'resumir-pdf-largo-con-ia' },
  { label: 'Escribir prompts', slug: 'como-escribir-buenos-prompts' },
  { label: 'Detectar fraudes', slug: 'como-detectar-correo-sms-fraudulento-phishing' },
  { label: 'Citar en APA', slug: 'citar-apa-7-bibliografia' },
  { label: 'Liberar espacio', slug: 'como-liberar-espacio-en-el-movil-sin-perder-fotos' },
];

export type SectionKey = keyof typeof SECTIONS;
