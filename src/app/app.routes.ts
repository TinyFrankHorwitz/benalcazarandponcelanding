import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { ServicesOverview } from './features/services/services-overview/services-overview';
import { ServiceDetail } from './features/services/service-detail/service-detail';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';
import { BlogList } from './features/blog/blog-list/blog-list';
import { BlogDetail } from './features/blog/blog-detail/blog-detail';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'servicios', component: ServicesOverview },
  { path: 'servicios/:id', component: ServiceDetail },
  { path: 'nosotros', component: About },
  { path: 'contacto', component: Contact },
  //{ path: 'blog', component: BlogList },
  //{ path: 'blog/:slug', component: BlogDetail },

  { path: '**', redirectTo: '' }
];
