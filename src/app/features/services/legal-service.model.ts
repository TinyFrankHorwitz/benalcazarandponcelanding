export interface LegalService {
  id: string;
  /** Nombre del icono Lucide que representa el área, p. ej. 'gavel' */
  icon: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  approach: string;
}
