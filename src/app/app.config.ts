import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // 🌟 補這行

import { routes } from './app.routes';

export class AppConfig { }

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient() // 🌟 補這行，這樣全專案才能用 HttpClient 網路功能！
  ]
};
