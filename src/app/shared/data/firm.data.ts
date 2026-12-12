import { Attorney, FirmInfo, FirmValue, Stat, Testimonial } from '../models/firm.model';

// DATOS ESTÁTICOS DEL DESPACHO
// (editar aquí los datos reales: nombre, contacto, equipo)

export const FIRM: FirmInfo = {
  name: 'Vidal & Asociados',
  monogram: 'V&A',
  tagline: 'Estudio Jurídico',
  since: 1998,
  address: 'Av. Amazonas N34-18 y Patria, Piso 8 — Quito',
  phone: '+593 2 245 6789',
  whatsapp: '593991234567',
  email: 'consultas@vidalasociados.ec',
  hours: 'Lun a Vie · 08:30 – 18:00 · Sáb con cita previa',
};

export const ATTORNEYS: Attorney[] = [
  {
    initials: 'HV',
    name: 'Dra. Helena Vidal',
    role: 'Directora y socia fundadora',
    bio: 'Máster en Derecho Penal. Más de 25 años de ejercicio en defensa estratégica y derecho público. Profesora invitada de litigación oral.',
  },
  {
    initials: 'MP',
    name: 'Lic. Marco Puente',
    role: 'Socio · Derecho Corporativo',
    bio: 'Estructuración societaria, fusiones y adquisiciones. Asesor de más de 120 empresas nacionales y extranjeras en sus operaciones locales.',
  },
  {
    initials: 'AR',
    name: 'Dra. Andrea Ríos',
    role: 'Socia · Litigio y Conflictos',
    bio: 'Árbitro certificada. Dirige la práctica de resolución de conflictos con foco en arbitraje comercial y litigio civil de alta complejidad.',
  },
];

export const STATS: Stat[] = [
  { value: '28+', label: 'Años de trayectoria' },
  { value: '1.500+', label: 'Casos atendidos' },
  { value: '12', label: 'Áreas de práctica' },
  { value: '96%', label: 'Clientes que recomiendan' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Recuperamos una cartera que dábamos por perdida. El proceso fue claro, sin sorpresas y con resultados en menos de un año.',
    author: 'Gerencia financiera',
    role: 'Compañía comercial · Quito',
  },
  {
    quote:
      'Nos acompañaron en la constitución de la empresa y en todos los acuerdos con nuestros socios. Prevenir fue la mejor decisión.',
    author: 'Fundador',
    role: 'Startup de tecnología · Cuenca',
  },
  {
    quote:
      'Profesionalismo y calidez humana en un proceso familiar difícil. Siempre supimos qué pasaba y qué seguía.',
    author: 'Cliente particular',
    role: 'Caso de familia · Guayaquil',
  },
];

export const VALUES: FirmValue[] = [
  {
    title: 'Ética',
    desc: 'Confidencialidad absoluta y transparencia en cada honorario. Su caso nunca se convierte en conversación.',
  },
  {
    title: 'Estrategia',
    desc: 'Cada asunto se planea antes de escribir la primera carta: escenarios, riesgos y plazos sobre la mesa.',
  },
  {
    title: 'Cercanía',
    desc: 'Un abogado responsable de su caso, accesible y con respuestas en menos de 24 horas hábiles.',
  },
  {
    title: 'Excelencia',
    desc: 'Formación continua, actualización normativa permanente y estándares de calidad exigibles en cada entrega.',
  },
];
