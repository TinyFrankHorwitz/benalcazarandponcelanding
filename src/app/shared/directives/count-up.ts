import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  Renderer2,
} from '@angular/core';

/**
 * Animación de conteo (count-up).
 *
 * El número contenido en el elemento sube desde 0 hasta su valor final
 * la **primera vez** que el elemento aparece en pantalla (IntersectionObserver),
 * y luego se desconecta para no volver a ejecutarse.
 *
 * Uso:
 *   <strong [appCountUp]="stat.value">{{ stat.value }}</strong>
 *
 * El nodo de texto lo crea la interpolación; esta directiva lo reutiliza para
 * escribir en él, de modo que SSR e hidratación siguen siendo consistentes
 * (el valor inicial renderizado siempre es el final).
 */
@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUp implements OnInit, AfterViewInit, OnDestroy {
  /** Valor final a animar, p. ej. "28+" — fuente fiable en toda navegación */
  @Input() appCountUp = '';

  private textNode?: Text;
  private prefix = '';
  private suffix = '';
  private target = 0;
  private started = false;
  private observer?: IntersectionObserver;
  private frame?: number;

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    private zone: NgZone,
  ) {}

  ngOnInit(): void {
    const node = this.el.nativeElement.firstChild;
    // nodeType 3 = Text (evita referenciar el global `Node` en el servidor)
    if (!node || node.nodeType !== 3) {
      return;
    }

    this.textNode = node as Text;
    // El @Input es la fuente fiable: en navegación cliente el nodo de texto
    // aún está vacío cuando corre ngOnInit (la interpolación no se evaluó
    // todavía), lo que dejaba el objetivo en 0.
    const raw = this.appCountUp || this.textNode.data || '';
    this.parse(raw);
    // Estado inicial: valor final (idéntico en SSR y en cliente)
    this.render(this.target);
  }

  ngAfterViewInit(): void {
    this.startWatching();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }
  }

  /**
   * Observa la entrada en pantalla una sola vez.
   * Se ejecuta fuera de la zona de Angular: la animación no dispara change detection.
   */
  startWatching(): void {
    if (this.started || !this.textNode) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.observer?.disconnect();
              this.animate();
            }
          }
        },
        { threshold: 0.35 },
      );
      this.observer.observe(this.el.nativeElement);
    });
  }

  private animate(): void {
    if (this.started || !this.textNode) {
      return;
    }
    this.started = true;

    const duration = 1600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cúbico
      this.render(Math.round(this.target * eased));

      if (t < 1) {
        this.frame = requestAnimationFrame(tick);
      } else {
        this.render(this.target);
        this.frame = undefined;
      }
    };

    this.render(0);
    this.frame = requestAnimationFrame(tick);
  }

  /** Separa prefijo / número / sufijo: "1.500+" → 1500 y "+" */
  private parse(raw: string): void {
    const match = raw.match(/^([^0-9]*)([\d.,]+)(.*)$/);
    if (!match) {
      this.target = 0;
      return;
    }
    this.prefix = match[1];
    this.suffix = match[3];
    // Quita separadores de miles (.) y convierte a entero
    this.target = Number.parseInt(match[2].replace(/[.,]/g, ''), 10) || 0;
  }

  private render(value: number): void {
    if (!this.textNode) {
      return;
    }
    const text = `${this.prefix}${value.toLocaleString('es-EC')}${this.suffix}`;
    this.renderer.setValue(this.textNode, text);
  }
}
