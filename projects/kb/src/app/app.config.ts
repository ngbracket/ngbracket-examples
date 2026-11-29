import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { RouteReuseStrategy, TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideExampleA11y } from 'shared';

import { routes } from './app.routes';
import { KbRouteReuseStrategy } from './route-reuse';
import { KbTitleStrategy } from './title-strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled' })),
    { provide: TitleStrategy, useClass: KbTitleStrategy },
    { provide: RouteReuseStrategy, useClass: KbRouteReuseStrategy },
    // Dev-only in-app accessibility auditing (overlay + grouped console report).
    provideExampleA11y(),
  ],
};
