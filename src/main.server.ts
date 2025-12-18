// src/main.server.ts
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideServerRendering } from '@angular/platform-server';

import { AppComponent } from './app/app';
import { routes } from './app/app.routes';
import { config } from './app/app.config.server'; // si lo tienes

// Exporta una función que Angular SSR invocará por petición
export default function renderServerApp(context: BootstrapContext) {
  return bootstrapApplication(AppComponent, {
    providers: [
      provideServerRendering(),     // SSR
      provideRouter(routes),        // Rutas
      // ...otros providers si los tienes
    ]
  }, context);
}
