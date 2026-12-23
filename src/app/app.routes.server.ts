import { RenderMode, ServerRoute } from '@angular/ssr';
import { LEGAL_SERVICES } from './features/services/legal-services.data';
import { BLOG_ENTRIES } from './features/blog/blog.data';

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
  /*
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => BLOG_ENTRIES.map(entry => ({ slug: entry.slug })),
  },
  */
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
