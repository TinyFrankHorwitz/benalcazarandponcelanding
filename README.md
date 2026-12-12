# lawyer-landing

Landing page de un despacho de abogados (**Vidal & Asociados**), construida con el
mismo enfoque de arquitectura que el proyecto raíz `duque-matriz`, pero como
**proyecto completamente aislado**.

## Aislamiento de alcance (scope)

- Todo el proyecto vive dentro de `lawyer-landing/`: su propio `package.json`,
  `angular.json`, `tsconfig*`, `src/` y `dist/`. **No modifica ni depende del
  código de la app raíz** (salvo `node_modules` no compartido: tiene el suyo).
- Único punto de contacto con el exterior: la paleta de colores se importa
  desde `../../newassets/palette.scss` (archivo creado por el usuario como
  fuente única de color) y los servicios desde `newassets/servicios_legales.md`.
- `newassets/palette.scss` solo requirió una corrección mínima: las
  propiedades CSS personalizadas estaban a nivel raíz (inválido en Sass) y se
  envolvieron en `:root { }`.

## Cómo ejecutar

```bash
cd lawyer-landing
npm install
npm start          # dev server
npm run build      # build producción (SSR + prerender)
npm run serve:ssr:lawyer-landing   # probar el servidor SSR
```

## Enfoque de arquitectura (espejo del proyecto raíz)

- **Standalone components** + `provideRouter` / `provideClientHydration`.
- **SSR con prerender** (`app.routes.server.ts`, `RenderMode.Prerender`,
  `getPrerenderParams` para `servicios/:id`).
- **Feature folders**: `features/{home,services,about,contact}` con subcarpetas
  por componente (`.ts` / `.html` / `.scss`).
- **Sin capa de servicios ni HttpClient**: los datos son archivos TypeScript
  estáticos y tipados (`legal-services.data.ts`, `shared/data/firm.data.ts`).
- **Comunicación por `@Input` / `@Output`** y estados con campos de clase
  simples (mismo estilo que el proyecto raíz).
- **Rutas planas y eager** en `app.routes.ts` con redirect `**`.
- **Reutilizables compartidos** en `shared/components/`: `header`, `footer`,
  `floating-contact`, `section-heading`, `page-hero`, `cta-band`, más
  `service-card` (reutilizado por home y listado de servicios), todos
  re-estilados al tono sobrio del despacho. Incluye la directiva
  `shared/directives/count-up.ts` (cifras que cuentan de 0 al valor final la
  primera vez que aparecen en pantalla, SSR-safe).
- **Iconografía**: `lucide-angular` (SVG por nombre). Los 12 iconos de
  servicios se registran en `app.config.ts` (`LucideAngularModule.pick`) y
  cada servicio declara su icono en `legal-services.data.ts` (campo `icon`).

## Imágenes

Fotos de stock en `public/img/` (licencia gratuita de Pexels, sin atribución
obligatoria). Se sirven desde `/img/...` en plantillas y estilos; para
reemplazarlas basta con **mantener el mismo nombre de archivo**:

| Archivo | Uso |
|---|---|
| `hero-office.jpg` | Fondo del hero de inicio (con velo de paleta) |
| `consultation.jpg` | Sección "El despacho" del inicio |
| `library.jpg` | Historia en la página Nosotros |
| `signing.jpg` | Columna de contacto |
| `courthouse.jpg` | Fondo del hero de Servicios |

`angular.json` copia `public/` a `dist/.../browser/` mediante la opción
`assets`.

## Contenido editable

Todos los datos ficticios están centralizados:

- `src/app/shared/data/firm.data.ts` — nombre, contacto, equipo, estadísticas,
  testimonios y valores.
- `src/app/features/services/legal-services.data.ts` — los 12 servicios de
  `newassets/servicios_legales.md` con descripciones.

El formulario de contacto no tiene backend: muestra una confirmación local
(conectar a un endpoint cuando exista).
