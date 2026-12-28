import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

if (typeof window !== 'undefined' && 'serviceWorker' in navigator && window.location.protocol !== 'file:') {
  if (import.meta.env.DEV) {
    // In Vite dev preview, remove any previously registered PWA Service Worker and cache
    // so unhashed /src/* TypeScript modules always reflect the latest edition immediately.
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
      .catch(() => {});
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key.startsWith('thailand-aktuell-pwa-'))
              .map((key) => caches.delete(key))
          )
        )
        .catch(() => {});
    }
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration optional in unsupported contexts
      });
    });
  }
}
