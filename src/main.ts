import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .then(() => {
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      window.isSecureContext
    ) {
      const host = window.location.hostname;
      const isLocalDev = host === 'localhost' || host === '127.0.0.1' || host === '[::1]';

      if (isLocalDev) {
        // Evita que o Service Worker intercepte HMR/Vite e deixe localhost em carregamento infinito
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => regs.forEach((reg) => void reg.unregister()))
          .catch(() => {});
        return;
      }

      const register = () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
          // Falha silenciosa em ambientes sem suporte a Service Worker
        });
      };
      if (document.readyState === 'complete') {
        register();
      } else {
        window.addEventListener('load', register, { once: true });
      }
    }
  })
  .catch((err) => console.error(err));
