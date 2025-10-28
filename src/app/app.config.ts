import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

// Note: removed provideClientHydration(withEventReplay()) to avoid server-side event
// replay/hydration issues during development. If you need client-side hydration,
// re-enable withEventReplay but ensure DOM access is fully guarded in components.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes)
  ]
};
