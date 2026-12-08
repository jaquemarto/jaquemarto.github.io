// Navegación simple por "hash" (#/curso/leccion), funciona sin servidor.
import { useSyncExternalStore } from 'react';

function leer(): string[] {
  return decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('?')[0].split('/').filter(Boolean);
}

export function useRuta(): string[] {
  const h = useSyncExternalStore(
    (o) => {
      window.addEventListener('hashchange', o);
      return () => window.removeEventListener('hashchange', o);
    },
    () => location.hash,
  );
  void h;
  return leer();
}

export function parametros(): URLSearchParams {
  const q = location.hash.split('?')[1] ?? '';
  return new URLSearchParams(q);
}

export function ir(ruta: string) {
  location.hash = ruta.startsWith('#') ? ruta : '#/' + ruta.replace(/^\//, '');
  window.scrollTo(0, 0);
}
