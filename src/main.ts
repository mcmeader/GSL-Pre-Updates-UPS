import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { environment } from './app/environments/environment';
// Import a function which adds the web components to the window
import { defineCustomElements as defineCustomUpsElements } from '@ux/components/loader';

// Register the UPS web components
defineCustomUpsElements(window);
if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));
