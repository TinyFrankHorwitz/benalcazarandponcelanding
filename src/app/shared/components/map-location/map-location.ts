import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  Input,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FirmLocation } from '../../models/firm.model';
import { FIRM } from '../../data/firm.data';

declare const google: any;

/** Carga única de la Google Maps JavaScript API (compartida entre instancias). */
let googleMapsLoader: Promise<void> | null = null;

function loadGoogleMaps(apiKey: string): Promise<void> {
  if (!googleMapsLoader) {
    googleMapsLoader = new Promise<void>((resolve, reject) => {
      const w = window as unknown as { google?: { maps?: unknown } };
      if (w.google?.maps) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src =
        'https://maps.googleapis.com/maps/api/js?key=' +
        encodeURIComponent(apiKey) +
        '&language=es&region=EC';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        googleMapsLoader = null;
        reject(new Error('No se pudo cargar Google Maps'));
      };
      document.head.appendChild(script);
    });
  }
  return googleMapsLoader;
}

/**
 * Mapa de ubicación del despacho.
 *
 * Configurado desde `FIRM.location` (src/app/shared/data/firm.data.ts):
 *  - `lat` / `lng` → punto exacto del marcador.
 *  - `zoom` → nivel de zoom inicial (por defecto 16).
 *  - `apiKey` → clave de Google Maps API; si está vacía se usa un embed
 *    gratuito de OpenStreetMap (sin clave) para que el mapa nunca quede vacío.
 *
 * Solo la Google Maps API se inicializa en el navegador (tras la hidratación);
 * sin clave, el iframe de OpenStreetMap se renderiza también en el servidor,
 * por lo que el mapa aparece incluso si el JavaScript no llega a ejecutarse.
 */
@Component({
  selector: 'app-map-location',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-location.html',
  styleUrl: './map-location.scss',
})
export class MapLocation implements OnInit, AfterViewInit {
  /** Punto exacto del mapa (lat, lng, zoom, apiKey, markerTitle). */
  @Input() location: FirmLocation = FIRM.location;

  /** Dirección en texto que se muestra bajo el mapa. */
  @Input() address: string = FIRM.address;

  @ViewChild('canvas', { static: true })
  private canvas!: ElementRef<HTMLDivElement>;

  /** true → no hay clave de Google: se muestra OpenStreetMap. */
  useFallback = false;

  /** true → falló la carga de Google Maps. */
  loadError = false;

  /** Embed de OpenStreetMap (URL segura para el iframe). */
  osmEmbedUrl: SafeResourceUrl = '';

  /** Enlace "Cómo llegar" hacia el punto exacto. */
  directionsUrl = '';

  private map: any = null;

  constructor(
    @Inject(PLATFORM_ID) private readonly platformId: object,
    private readonly sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const { lat, lng } = this.location;
    const fmt = (n: number) => n.toFixed(6);
    const dLng = 0.004;
    const dLat = 0.003;
    const bbox = `${fmt(lng - dLng)},${fmt(lat - dLat)},${fmt(lng + dLng)},${fmt(lat + dLat)}`;

    this.osmEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&marker=${fmt(lat)},${fmt(lng)}`
    );
    this.directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${fmt(lat)},${fmt(lng)}`;

    // Se decide aquí (y no en ngAfterViewInit) para que el cambio sea
    // visible en la primera pasada de detección de cambios: si se hiciera
    // después, Angular en modo desarrollo lanzaría
    // ExpressionChangedAfterItHasBeenCheckedError y el mapa quedaría
    // bloqueado en "Cargando mapa…". Además, así el iframe se renderiza
    // también en el servidor y el mapa carga sin depender del JavaScript.
    this.useFallback = !this.apiKey;
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || !this.apiKey) {
      return;
    }

    loadGoogleMaps(this.apiKey)
      .then(() => this.initMap())
      .catch(() => {
        this.loadError = true;
      });
  }

  private get apiKey(): string {
    return this.location.apiKey?.trim() ?? '';
  }

  get markerTitle(): string {
    return this.location.markerTitle?.trim() || 'Nuestra oficina';
  }

  private initMap(): void {
    const { lat, lng, zoom = 16 } = this.location;
    const center = { lat, lng };

    this.map = new google.maps.Map(this.canvas.nativeElement, {
      center,
      zoom,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      clickableIcons: false,
      gestureHandling: 'cooperative',
    });

    new google.maps.Marker({
      position: center,
      map: this.map,
      title: this.markerTitle,
      animation: google.maps.Animation?.DROP,
    });
  }
}
