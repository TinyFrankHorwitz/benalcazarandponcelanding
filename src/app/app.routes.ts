import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Services } from './features/services/services';
import { ServiceDetail } from './features/services/service-detail/service-detail';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'servicios', component: Services },
  { path: 'servicios/:id', component: ServiceDetail },
  { path: 'nosotros', component: About },
  { path: 'contacto', component: Contact },

  { path: '**', redirectTo: '' }
];
