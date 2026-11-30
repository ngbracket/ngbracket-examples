import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { RouteReuseStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { providePageTitle, provideRouterA11y } from '@ngbracket/router-a11y';
import { provideExampleA11y } from 'shared';

import { routes } from './app.routes';
import { KbRouteReuseStrategy } from './route-reuse';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled' })),
    // After a route change, focus moves to the new page's h1 (or <main>), and
    // each page gets its own title: "<route title> — Almanac".
    provideRouterA11y(),
    providePageTitle('%s — Almanac', { untitled: 'Almanac — Knowledge Base' }),
    { provide: RouteReuseStrategy, useClass: KbRouteReuseStrategy },
    // Dev-only in-app accessibility auditing (overlay + grouped console report).
    provideExampleA11y(),
  ],
};
