import { Attorney, FirmInfo, FirmValue, Stat, Testimonial } from '../models/firm.model';

// DATOS ESTÁTICOS DEL DESPACHO
// (editar aquí los datos reales: nombre, contacto, equipo)

export const FIRM: FirmInfo = {
  name: 'Benalcázar & Ponce Abogados',
  monogram: 'Benalcázar & Ponce Abogados',
  tagline: 'Firma de Abogados',
  since: 0,
  address: 'Ignacio San Maria e330 y Núñez de Vela, edificio Metropoli Mezanine 2 — SECTOR LA CAROLINA',
  phone: '022923232',
  whatsapp: '+593987162011',
  email: 'consultas@vidalasociados.ec',
  hours: 'Lun a Vie · 07:00 – 18:00',
  // Mapa de contacto: aquí se define el punto exacto del marcador
  location: {
    lat: -0.1788076570137114,
    lng: -78.48727169848873,
    zoom: 17,
    apiKey: '', // ← clave de Google Maps API (vacío = OpenStreetMap sin clave)
    markerTitle: 'Benalcázar & Ponce Abogados',
  },
};

export const ATTORNEYS: Attorney[] = [
  {
    initials: 'JM',
    name: 'José María Benalcázar Sánchez',
    photo: './img/jose-maria-benalcazar.jpg',
    role: 'Socio · Derecho procesal y litigación oral',
    bio: 'Abogado y socio de Benalcázar & Ponce desde 2015. Tiene maestrías en Derecho Procesal y Litigación Oral (UISEK) y en Derecho Procesal Penal y Litigación Oral (UIDE). También ejerce docencia técnica en la UDLA.',
  },
  {
    initials: 'JA',
    name: 'Juan Antonio Benalcázar Sánchez',
    photo: './img/juan-antonio-benalcazar.jpg',
    role: 'Abogado · Derecho penal y procesal',
    bio: 'Abogado por la Universidad San Francisco de Quito, con maestría en Derecho Penal y Procesal Penal por la Universidad Carlos III de Madrid. Su trayectoria incluye trabajo en la Sala Penal de la Corte Provincial de Pichincha y asesoría jurídica en la Asamblea Nacional.',
  },
];

export const STATS: Stat[] = [
  { value: '5000+', label: 'Casos resueltos' },
  { value: '5', label: 'Equipo de trabajo' },
  { value: '9', label: 'Áreas de práctica' },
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
