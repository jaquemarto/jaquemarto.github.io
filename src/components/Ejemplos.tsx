// Tablero con varios ejemplos para mirar: "Ejemplo 1 de 3", con flechas para pasar.
// Lo usan los pasos teóricos de las lecciones. Si el paso ya tenía su propia posición,
// esa va primero y los ejemplos siguen después ("Más ejemplos").
import { useEffect, useState } from 'react';
import Tablero, { flechas } from '../chess/Board';
import Texto from './Texto';
import type { Color, Ejemplo } from '../content/tipos';

export default function Ejemplos({ base, ejemplos }: { base?: { fen: string; formas?: string[]; orientacion?: Color }; ejemplos: Ejemplo[] }) {
  const lista: (Ejemplo & { base?: boolean })[] = base ? [{ ...base, texto: '', base: true }, ...ejemplos] : ejemplos;
  const [k, setK] = useState(0);
  const actual = lista[Math.min(k, lista.length - 1)];
  const n = ejemplos.length;
  const numero = base ? k : k + 1;

  // Flechas del teclado para pasar de ejemplo (si no se está escribiendo en un campo).
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') setK((x) => Math.min(lista.length - 1, x + 1));
      if (e.key === 'ArrowLeft') setK((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [lista.length]);

  return (
    <div className="ejemplos">
      <Tablero fen={actual.fen} orientacion={actual.orientacion} formas={flechas(actual.formas)} />
      <div className="ejemplos-barra">
        <button className="boton icono" onClick={() => setK(k - 1)} disabled={k === 0} aria-label="Ejemplo anterior">
          ‹
        </button>
        <div className="ejemplos-centro">
          <div className="ejemplos-titulo">
            {actual.base ? (
              <>
                Posición de la lección <span className="suave">· {n === 1 ? 'hay 1 ejemplo más' : `hay ${n} ejemplos más`} →</span>
              </>
            ) : (
              <>
                Ejemplo {numero} <span className="suave">de {n}</span>
              </>
            )}
          </div>
          <div className="ejemplos-puntos" aria-hidden>
            {lista.map((_, j) => (
              <span key={j} className={j === k ? 'actual' : ''} onClick={() => setK(j)} />
            ))}
          </div>
        </div>
        <button className="boton icono" onClick={() => setK(k + 1)} disabled={k >= lista.length - 1} aria-label="Ejemplo siguiente">
          ›
        </button>
      </div>
      {actual.texto && (
        <div className="ejemplos-texto">
          <Texto texto={actual.texto} enUnaLinea />
        </div>
      )}
    </div>
  );
}
