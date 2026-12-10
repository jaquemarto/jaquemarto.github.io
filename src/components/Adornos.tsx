// Stickers dibujados a mano (SVG propios) para los estilos "rosa", "olivia" y "vangogh".
// Son originales: mariposas, estrellas, brillitos, corazones, lunas, moños, flores, girasoles y remolinos.
import type { CSSProperties } from 'react';

export type NombreSticker = 'mariposa' | 'estrella' | 'brillo' | 'corazon' | 'luna' | 'mono' | 'flor' | 'girasol' | 'remolino' | 'astro';

const TRAZO = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function Sticker({ nombre, tam = 34, estilo, relleno }: { nombre: NombreSticker; tam?: number; estilo?: CSSProperties; relleno?: string }) {
  const f = relleno ?? 'var(--sticker-relleno)';
  let dibujo;
  switch (nombre) {
    case 'mariposa':
      dibujo = (
        <>
          <path d="M24 22 C14 6 3 8 5 18 C6 25 15 27 23 24 C14 28 9 36 15 40 C20 43 24 33 24 26" {...TRAZO} fill={f} />
          <path d="M24 22 C34 6 45 8 43 18 C42 25 33 27 25 24 C34 28 39 36 33 40 C28 43 24 33 24 26" {...TRAZO} fill={f} />
          <path d="M24 20 L24 36 M24 20 C22 14 19 11 17 10 M24 20 C26 14 29 11 31 10" {...TRAZO} />
        </>
      );
      break;
    case 'estrella':
      dibujo = <path d="M24 5 L29 18 L43 18.5 L32 27 L36 41 L24 33 L12 41 L16 27 L5 18.5 L19 18 Z" {...TRAZO} fill={f} />;
      break;
    case 'brillo':
      dibujo = (
        <>
          <path d="M24 4 C25.5 17 31 22.5 44 24 C31 25.5 25.5 31 24 44 C22.5 31 17 25.5 4 24 C17 22.5 22.5 17 24 4 Z" {...TRAZO} fill={f} />
          <path d="M40 6 v6 M37 9 h6" {...TRAZO} />
        </>
      );
      break;
    case 'corazon':
      dibujo = <path d="M24 41 C8 30 3 20 8 12 C13 5 21 7 24 14 C27 7 35 5 40 12 C45 20 40 30 24 41 Z" {...TRAZO} fill={f} />;
      break;
    case 'luna':
      dibujo = (
        <>
          <path d="M30 6 C19 8 12 17 13 27 C14 37 23 43 33 41 C26 37 22 30 23 22 C24 14 28 9 30 6 Z" {...TRAZO} fill={f} />
          <path d="M39 14 l1.5 3 3 1.5 -3 1.5 -1.5 3 -1.5 -3 -3 -1.5 3 -1.5 z" fill="currentColor" stroke="none" />
        </>
      );
      break;
    case 'mono':
      dibujo = (
        <>
          <path d="M24 22 C17 13 6 11 6 18 C6 25 17 26 24 22 Z" {...TRAZO} fill={f} />
          <path d="M24 22 C31 13 42 11 42 18 C42 25 31 26 24 22 Z" {...TRAZO} fill={f} />
          <path d="M22 24 C19 31 15 36 12 41 M26 24 C29 31 33 36 36 41" {...TRAZO} />
          <circle cx="24" cy="22" r="3" fill="currentColor" />
        </>
      );
      break;
    case 'flor':
      dibujo = (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="24" cy="13" rx="6" ry="9" transform={`rotate(${a} 24 24)`} {...TRAZO} fill={f} />
          ))}
          <circle cx="24" cy="24" r="4.5" fill="currentColor" />
        </>
      );
      break;
    case 'girasol':
      dibujo = (
        <>
          {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
            <path key={a} d="M24 4 C27 9 27 13 24 16 C21 13 21 9 24 4 Z" transform={`rotate(${a} 24 24)`} {...TRAZO} strokeWidth={1.8} fill={f} />
          ))}
          <circle cx="24" cy="24" r="8" {...TRAZO} fill="#7a4a1c" />
          <path d="M20 22 h.01 M24 20 h.01 M28 23 h.01 M22 27 h.01 M27 27 h.01" stroke="#e9b84a" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
      break;
    case 'remolino':
      dibujo = (
        <>
          <path d="M24 24 C24 20 30 20 30 25 C30 31 21 32 19 26 C16 18 26 13 33 17 C41 22 39 35 29 38 C19 41 9 34 9 24" {...TRAZO} strokeWidth={3} fill="none" />
          <path d="M6 30 C10 36 16 40 24 41" {...TRAZO} strokeWidth={2} opacity={0.6} />
        </>
      );
      break;
    case 'astro':
      dibujo = (
        <>
          <circle cx="24" cy="24" r="17" {...TRAZO} strokeWidth={2} strokeDasharray="5 3" fill="none" />
          <circle cx="24" cy="24" r="12" {...TRAZO} strokeWidth={2} strokeDasharray="4 3" fill="none" />
          <circle cx="24" cy="24" r="7" {...TRAZO} fill={f} />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 48 48" width={tam} height={tam} className="sticker" style={estilo} aria-hidden="true">
      {dibujo}
    </svg>
  );
}

const JUEGOS: Record<string, { n: NombreSticker; x: number; y: number; r: number; t: number }[]> = {
  vangogh: [
    { n: 'girasol', x: 6, y: 8, r: -8, t: 44 },
    { n: 'astro', x: 72, y: 0, r: 0, t: 28 },
    { n: 'remolino', x: 114, y: 22, r: 10, t: 36 },
    { n: 'luna', x: 52, y: 54, r: -6, t: 28 },
    { n: 'astro', x: 150, y: 76, r: 0, t: 18 },
  ],
  rosa: [
    { n: 'mono', x: 8, y: 10, r: -12, t: 40 },
    { n: 'corazon', x: 70, y: 0, r: 10, t: 30 },
    { n: 'flor', x: 120, y: 26, r: 0, t: 34 },
    { n: 'brillo', x: 52, y: 52, r: 0, t: 22 },
    { n: 'corazon', x: 150, y: 70, r: -14, t: 20 },
  ],
  olivia: [
    { n: 'mariposa', x: 10, y: 6, r: -10, t: 44 },
    { n: 'brillo', x: 78, y: 0, r: 0, t: 26 },
    { n: 'estrella', x: 118, y: 28, r: 12, t: 32 },
    { n: 'luna', x: 52, y: 52, r: -6, t: 30 },
    { n: 'corazon', x: 150, y: 74, r: 14, t: 18 },
  ],
};

/** Grupito de stickers al pie del menú lateral. */
export default function Adornos({ estilo }: { estilo: string }) {
  const juego = JUEGOS[estilo];
  if (!juego) return null;
  return (
    <div className="adornos" aria-hidden="true">
      {juego.map((s, i) => (
        <span key={i} style={{ position: 'absolute', left: s.x, top: s.y, transform: `rotate(${s.r}deg)` }}>
          <Sticker nombre={s.n} tam={s.t} />
        </span>
      ))}
    </div>
  );
}
