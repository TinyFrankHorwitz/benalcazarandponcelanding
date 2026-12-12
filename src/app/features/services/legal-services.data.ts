import { LegalService } from './legal-service.model';

// DATOS ESTÁTICOS DE ÁREAS DE PRÁCTICA
// Fuente: newassets/servicios_legales.md (12 servicios)
export const LEGAL_SERVICES: LegalService[] = [
  {
    id: 'penal',
    icon: 'gavel',
    name: 'Penal',
    shortDesc: 'Defensa penal en todas las etapas del proceso.',
    longDesc:
      'Representamos a personas naturales y jurídicas desde la etapa de investigación hasta el juicio, con una estrategia de defensa construida caso por caso.',
    highlights: [
      'Defensa en flagrancia y audiencias',
      'Delitos económicos y corporativos',
      'Quejas y recursos de apelación',
    ],
    approach:
      'Intervenimos desde el primer contacto con la autoridad para proteger su libertad y su patrimonio.',
  },
  {
    id: 'corporativo',
    icon: 'building-2',
    name: 'Corporativo',
    shortDesc: 'Constitución, gobierno y operación de su empresa.',
    longDesc:
      'Acompañamos el ciclo de vida completo de su compañía: constitución, acuerdos entre socios, reestructuraciones, fusiones y cumplimiento normativo.',
    highlights: [
      'Constitución y reestructuración de sociedades',
      'Pactos de socios y gobierno corporativo',
      'Due diligence y operaciones corporativas',
    ],
    approach:
      'Prevenimos el conflicto societario antes de que llegue a los tribunales.',
  },
  {
    id: 'recuperacion-de-cartera',
    icon: 'wallet',
    name: 'Recuperación de cartera',
    shortDesc: 'Cobro judicial y extrajudicial de deudas vencidas.',
    longDesc:
      'Diseñamos programas de recuperación de cartera para empresas financieras, comerciales y proveedores, desde la negociación amigable hasta la ejecución forzada.',
    highlights: [
      'Cobro extrajudicial y renegociación',
      'Ejecución de títulos y créditos hipotecarios',
      'Reestructuración de deuda con deudores',
    ],
    approach:
      'Recuperamos lo que es suyo con el menor costo y el menor tiempo posible.',
  },
  {
    id: 'propiedad-intelectual',
    icon: 'lightbulb',
    name: 'Propiedad Intelectual',
    shortDesc: 'Marcas, patentes, derechos de autor y know-how.',
    longDesc:
      'Registramos y defendemos sus activos intangibles ante la autoridad de propiedad intelectual, incluyendo oposiciones, renovaciones y acciones por infracción.',
    highlights: [
      'Registro y vigilancia de marcas',
      'Derechos de autor y licencias',
      'Acciones por competencia desleal',
    ],
    approach:
      'Su nombre y su innovación merecen protección desde el primer día.',
  },
  {
    id: 'inmobiliario',
    icon: 'house',
    name: 'Inmobiliario',
    shortDesc: 'Compraventa, arrendamiento y desarrollo inmobiliario.',
    longDesc:
      'Asesoramos en operaciones inmobiliarias de cualquier envergadura, verificando la situación jurídica del inmueble y acompañando el cierre hasta la inscripción registral.',
    highlights: [
      'Due diligence de inmuebles',
      'Contratos de compraventa y arrendamiento',
      'Regularización y registro catastral',
    ],
    approach:
      'Ninguna operación se cierra sin antes haber revisado cada matrícula.',
  },
  {
    id: 'familia',
    icon: 'heart-handshake',
    name: 'Familia',
    shortDesc: 'Divorcio, custodia, alimentos y sucesiones.',
    longDesc:
      'Atendemos los conflictos familiares con sensibilidad y firmeza, buscando acuerdos que protejan a las personas involucradas, en especial a los menores.',
    highlights: [
      'Divorcio y liquidación de sociedad conyugal',
      'Custodia, alimentos y régimen de visitas',
      'Sucesiones y testamentos',
    ],
    approach: 'Buscamos primero el acuerdo; litigamos solo cuando es necesario.',
  },
  {
    id: 'medio-ambiente-energia',
    icon: 'leaf',
    name: 'Medio ambiente y energía',
    shortDesc: 'Licenciamiento ambiental y proyectos de energía.',
    longDesc:
      'Acompañamos proyectos de energía y operaciones con impacto ambiental en su licenciamiento, evaluación de impacto y relación con las autoridades ambientales.',
    highlights: [
      'Licencias y permisos ambientales',
      'Proyectos de generación renovable',
      'Responsabilidad ambiental y sanciones',
    ],
    approach: 'Hacemos viable su proyecto dentro del marco legal vigente.',
  },
  {
    id: 'contratacion-publica',
    icon: 'landmark',
    name: 'Contratación Pública y Administrativo',
    shortDesc: 'Licitaciones y contratos con el Estado.',
    longDesc:
      'Representamos a contratistas estatales y privados en procesos de selección, contratos públicos, reclamaciones y contencioso administrativo.',
    highlights: [
      'Procesos de licitación y selección',
      'Reclamaciones y recursos administrativos',
      'Contencioso administrativo',
    ],
    approach: 'Conocemos el procedimiento público y sus plazos críticos.',
  },
  {
    id: 'resolucion-de-conflictos',
    icon: 'scale',
    name: 'Resolución de conflictos',
    shortDesc: 'Arbitraje, mediación y litigio estratégico.',
    longDesc:
      'Resolvemos disputas comerciales por la vía más eficiente: mediación, arbitraje nacional e internacional o litigio, según su interés.',
    highlights: [
      'Arbitraje comercial nacional e internacional',
      'Mediación y conciliación',
      'Litigio civil y comercial',
    ],
    approach:
      'Elegimos la vía que resuelve, no la que alarga el conflicto.',
  },
  {
    id: 'laboral',
    icon: 'briefcase',
    name: 'Laboral',
    shortDesc: 'Empleadores y trabajadores, de lado a lado.',
    longDesc:
      'Asesoramos empresas en contratación, disciplina interna y despidos, y representamos a trabajadores en reclamaciones por prestaciones y despido injustificado.',
    highlights: [
      'Contratos y políticas internas',
      'Despidos y terminación de contrato',
      'Acciones por prestaciones laborales',
    ],
    approach: 'Cumplimiento laboral hoy, cero sorpresas mañana.',
  },
  {
    id: 'deportivo',
    icon: 'trophy',
    name: 'Deportivo',
    shortDesc: 'Contratos de atletas, clubes y federaciones.',
    longDesc:
      'Negociamos contratos de talento deportivo, patrocinios, transferencias y resolvemos controversias ante federaciones y tribunales deportivos.',
    highlights: [
      'Contratos de jugadores y entrenadores',
      'Patrocinios y derechos de imagen',
      'Controversias ante federaciones',
    ],
    approach:
      'El deporte también se rige por reglas; nosotros las dominamos.',
  },
  {
    id: 'constitucional',
    icon: 'shield-check',
    name: 'Constitucional',
    shortDesc: 'Defensa de derechos fundamentales.',
    longDesc:
      'Impugnamos actuaciones estatales que vulneran derechos fundamentales mediante acción de protección, habeas corpus, habeas data y acciones de inconstitucionalidad.',
    highlights: [
      'Acción de protección de derechos',
      'Habeas corpus y habeas data',
      'Acciones de inconstitucionalidad',
    ],
    approach:
      'Cuando el Estado excede sus límites, nuestra Constitución responde.',
  },
];
