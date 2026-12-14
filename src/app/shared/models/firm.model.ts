/** Punto exacto del mapa de contacto (marcador del despacho) */
export interface FirmLocation {
  /** Latitud del marcador (decimal, sur negativo). Ej: -0.20755 */
  lat: number;
  /** Longitud del marcador (decimal, oeste negativo). Ej: -78.49712 */
  lng: number;
  /** Nivel de zoom inicial del mapa (por defecto 16) */
  zoom?: number;
  /**
   * Clave de la Google Maps JavaScript API.
   * Si está vacía se muestra un embed gratuito de OpenStreetMap en su lugar.
   */
  apiKey?: string;
  /** Texto del marcador y título de la ubicación */
  markerTitle?: string;
}

export interface FirmInfo {
  name: string;
  monogram: string;
  tagline: string;
  since: number;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  /** Ubicación exacta que se muestra en el mapa de contacto */
  location: FirmLocation;
}

export interface Attorney {
  initials: string;
  name: string;
  photo: string;
  role: string;
  bio: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface FirmValue {
  title: string;
  desc: string;
}
