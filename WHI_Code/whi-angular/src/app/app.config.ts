import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { WHI_SITE_INFO } from './content/site-info';
import { SITE_INFO } from './shared/site-info';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: SITE_INFO, useValue: WHI_SITE_INFO },
  ],
};
