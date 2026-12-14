import { BlogEntry } from './blog.model';

// Contenido de ejemplo del blog. Sustituir estos textos por las publicaciones aprobadas.
export const BLOG_ENTRIES: BlogEntry[] = [
  {
    slug: 'contratos-comerciales-sin-sorpresas',
    title: 'Contratos comerciales: cómo prevenir problemas antes de firmar',
    date: '12 de diciembre de 2026',
    category: 'Derecho corporativo',
    author: 'Dra. Helena Vidal',
    authorPhoto: './img/default_profile.jpg',
    paragraphs: [
      'Un contrato claro permite que cada parte entienda qué debe hacer, cuándo debe hacerlo y qué ocurre si algo no sale según lo previsto. Revisarlo con tiempo ayuda a identificar obligaciones poco precisas y costos que pueden pasar inadvertidos.',
      'Antes de firmar, conviene comprobar que el alcance del servicio, los plazos, la forma de pago y las responsabilidades estén descritos con palabras concretas. También es importante definir cómo se comunicarán los cambios y quién puede aprobarlos.',
      'Las cláusulas de terminación, confidencialidad y solución de controversias merecen atención especial. Su contenido debe corresponder a la operación y a la relación comercial, no limitarse a copiar un formato genérico.',
      'Una revisión preventiva no elimina todos los riesgos, pero permite negociar con información y dejar constancia de los acuerdos. Si el contrato involucra montos relevantes o compromisos de largo plazo, el acompañamiento legal puede evitar desacuerdos costosos.',
    ],
  },
  {
    slug: 'que-hacer-ante-una-cobranza',
    title: 'Recibió una notificación de cobro: pasos para responder a tiempo',
    date: '28 de noviembre de 2026',
    category: 'Recuperación de cartera',
    author: 'Lic. Marco Puente',
    authorPhoto: './img/default_profile.jpg',
    paragraphs: [
      'Una notificación de cobro requiere atención, aunque usted considere que la deuda ya fue pagada o que el monto no es correcto. Guarde el documento y anote la fecha en que lo recibió para no perder de vista los plazos indicados.',
      'Revise quién reclama el pago, cuál es el origen de la obligación y qué documentos respaldan el valor. Compare la información con sus comprobantes, contratos y comunicaciones previas antes de realizar un pago o aceptar una propuesta.',
      'Si la notificación proviene de una autoridad, identifique el procedimiento y el plazo para contestar. Una respuesta tardía puede limitar las opciones disponibles, por eso es útil pedir asesoría cuanto antes.',
      'Mantenga un registro escrito de cada gestión y evite entregar documentos originales sin respaldo. Con la información ordenada, un profesional puede evaluar si corresponde pagar, negociar o presentar una objeción.',
    ],
  },
  {
    slug: 'acuerdos-familiares-y-mediacion',
    title: 'Mediación familiar: acuerdos claros para decisiones importantes',
    date: '6 de noviembre de 2026',
    category: 'Familia',
    author: 'Dra. Andrea Ríos',
    authorPhoto: './img/default_profile.jpg',
    paragraphs: [
      'Cuando surgen desacuerdos familiares, la mediación ofrece un espacio para conversar con acompañamiento neutral y buscar compromisos que las partes puedan cumplir. El proceso permite abordar las necesidades de cada persona con mayor control sobre el resultado.',
      'Prepararse ayuda a que la conversación sea productiva. Reúna la información relevante, piense qué aspectos son prioritarios y distinga entre lo que necesita y la forma específica de conseguirlo.',
      'Los acuerdos deben ser comprensibles y específicos: quién hará qué, en qué plazo y cómo se resolverán los cambios futuros. En asuntos que involucran a niñas, niños o adolescentes, sus derechos y bienestar guían cualquier decisión.',
      'La mediación no es adecuada para todas las situaciones. Antes de iniciar, conviene conocer sus alcances y revisar si existen condiciones que requieran otra vía de protección o resolución.',
    ],
  },
];
