import { RenderMode, ServerRoute } from '@angular/ssr';
import { LEGAL_SERVICES } from './features/services/legal-services.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'servicios/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      return LEGAL_SERVICES.map(service => ({
        id: service.id
      }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
