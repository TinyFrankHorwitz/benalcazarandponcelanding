import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  Briefcase,
  Building2,
  Gavel,
  HeartHandshake,
  House,
  Landmark,
  Leaf,
  Lightbulb,
  LucideAngularModule,
  Scale,
  ShieldCheck,
  Trophy,
  Wallet,
} from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideClientHydration(withEventReplay()),
    // Iconos Lucide disponibles en toda la app (tarjetas y detalle)
    importProvidersFrom(
      LucideAngularModule.pick({
        Briefcase,
        Building2,
        Gavel,
        HeartHandshake,
        House,
        Landmark,
        Leaf,
        Lightbulb,
        Scale,
        ShieldCheck,
        Trophy,
        Wallet,
      }),
    ),
  ]
};
