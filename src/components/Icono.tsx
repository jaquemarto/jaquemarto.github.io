// Íconos propios de la app (SVG de línea, 24×24), para no depender de emojis.
// En el estilo "olivia" el CSS los convierte en stickers (relleno lila, borde blanco y un leve giro).
import type { CSSProperties } from 'react';

export type NombreIcono =
  | 'hoy' | 'curso' | 'aperturas' | 'tactica' | 'finales' | 'jugar' | 'dos' | 'analisis' | 'enciclopedia' | 'ajustes'
  | 'buscar' | 'racha' | 'pista' | 'objetivo' | 'bandera' | 'deshacer' | 'girar' | 'check' | 'flecha' | 'mas'
  | 'trofeo' | 'reloj' | 'estrella' | 'calendario' | 'repaso' | 'puntos' | 'cerrar' | 'tablas' | 'izquierda' | 'derecha' | 'lapiz' | 'caballo' | 'logo' | 'musica' | 'play' | 'pausa' | 'siguiente' | 'anterior' | 'volumen' | 'basura' | 'mezclar' | 'glosario';

// Cada ícono es una lista de trazos "d" (y círculos como "c:cx,cy,r").
const TRAZOS: Record<NombreIcono, string[]> = {
  hoy: ['M4 11.5 12 5l8 6.5', 'M6 10v9h12v-9', 'M10 19v-5h4v5'],
  curso: ['M3 8.5 12 4l9 4.5-9 4.5z', 'M7 10.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.5', 'M21 8.5V13'],
  aperturas: ['M7 20.5h11v-2.4c0-5-1.7-8.6-5.7-10.3L11 5 9.6 7.3C7.2 8.4 5.3 10.6 4.8 13.2l2.2 1.3 2.7-1.7c.6 1.5-.3 3.1-1.5 4.5z', 'c:10.6,9.6,.6'],
  tactica: ['M13 3 5 13.5h6L10 21l9-11h-6z'],
  finales: ['M12 3v3', 'M10.5 4.5h3', 'M8 9.5c0-1.5 1.8-2.5 4-2.5s4 1 4 2.5c0 2-2 3-2 6H10c0-3-2-4-2-6z', 'M7 19.5h10', 'M8.5 15.5h7l1 4h-9z'],
  jugar: ['c:12,12,8.5', 'M10 8.8v6.4l5.2-3.2z'],
  dos: ['c:9,8.5,3', 'M3.5 19c.6-3 2.7-4.8 5.5-4.8s4.9 1.8 5.5 4.8', 'c:16.5,9.5,2.4', 'M15.5 14.4c2.6-.3 4.4 1.3 5 4.1'],
  analisis: ['c:10.5,10.5,6', 'M15 15l5 5', 'M7.5 12l2-2.2 1.8 1.4 2.2-2.7'],
  enciclopedia: ['M5 4.5h11a2 2 0 0 1 2 2V20H7a2 2 0 0 1-2-2z', 'M5 18a2 2 0 0 1 2-2h11', 'M9 8.5h5'],
  ajustes: ['M4 7.5h8.5', 'M16.5 7.5H20', 'c:14.5,7.5,2', 'M4 16.5h3', 'M11 16.5h9', 'c:9,16.5,2'],
  buscar: ['c:11,11,6.5', 'M16 16l4.5 4.5'],
  glosario: ['M3.5 18.5 8 6l4.5 12.5', 'M5.3 14h5.4', 'M15 9h5.5', 'M15 13h5.5', 'M15 17h5.5'],
  racha: ['M12 21c-3.6 0-6-2.4-6-5.6 0-3.3 2.6-4.7 3.4-8 1.6 1 2.4 2.4 2.6 3.8 1-1.3 1.4-3 1.2-5.2 3.2 2 4.8 5.6 4.8 9.4 0 3.2-2.4 5.6-6 5.6z'],
  pista: ['M9 17.5h6', 'M10 20.5h4', 'M12 3.5a5.5 5.5 0 0 0-3.3 9.9c.8.6 1.3 1.6 1.3 2.6h4c0-1 .5-2 1.3-2.6A5.5 5.5 0 0 0 12 3.5z'],
  objetivo: ['c:12,12,8.5', 'c:12,12,4.8', 'c:12,12,1.2'],
  bandera: ['M6 21V4', 'M6 4.5c4-2 6 2 12 0v8c-6 2-8-2-12 0'],
  deshacer: ['M9 7 4.5 11 9 15', 'M5 11h9a5 5 0 0 1 0 10h-3'],
  girar: ['M7 4v14', 'M4 15l3 3 3-3', 'M17 20V6', 'M14 9l3-3 3 3'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  flecha: ['M5 12h14', 'M13 6l6 6-6 6'],
  mas: ['M12 5v14', 'M5 12h14'],
  trofeo: ['M8 4h8v5a4 4 0 0 1-8 0z', 'M8 6H5c0 3 1.3 4.5 3.2 4.8', 'M16 6h3c0 3-1.3 4.5-3.2 4.8', 'M12 13v4', 'M8.5 20.5h7l-.8-3.5H9.3z'],
  reloj: ['c:12,13,7.5', 'M12 9.5V13l2.5 2', 'M10 3h4'],
  estrella: ['M12 3.8l2.5 5.2 5.6.7-4.1 3.9 1 5.6L12 16.5l-5 2.7 1-5.6-4.1-3.9 5.6-.7z'],
  calendario: ['M4.5 6.5h15v13h-15z', 'M4.5 10.5h15', 'M8.5 4v4M15.5 4v4'],
  repaso: ['M19.5 12a7.5 7.5 0 0 1-13.4 4.6', 'M4.5 12a7.5 7.5 0 0 1 13.4-4.6', 'M18.5 3.5v4.2h-4.2', 'M5.5 20.5v-4.2h4.2'],
  puntos: ['c:6,12,.6', 'c:12,12,.6', 'c:18,12,.6'],
  cerrar: ['M6 6l12 12', 'M18 6 6 18'],
  mezclar: ['M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 4.8c1.1 1.6 2.3 2.6 4.3 2.6H21', 'M3 17h3.5c1.3 0 2.3-.4 3.1-1.2', 'M14.4 8.2c.8-.8 1.8-1.2 3.1-1.2H21', 'M18.5 4.5 21 7l-2.5 2.5', 'M18.5 14.5 21 17l-2.5 2.5'],
  tablas: ['M5 19 19 5', 'c:7.5,8,2', 'c:16.5,16,2'],
  izquierda: ['M14.5 6l-6 6 6 6'],
  derecha: ['M9.5 6l6 6-6 6'],
  lapiz: ['M5 19l1-4L15.5 5.5a2.1 2.1 0 0 1 3 3L9 18z', 'M13.5 7.5l3 3'],
  musica: ['M9 18V6l10-2v12', 'c:6.5,18,2.5', 'c:16.5,16,2.5'],
  play: ['M8 5.5v13l10.5-6.5z'],
  pausa: ['M8.5 5.5v13', 'M15.5 5.5v13'],
  siguiente: ['M6 6v12l8.5-6z', 'M18 6v12'],
  anterior: ['M18 6v12l-8.5-6z', 'M6 6v12'],
  volumen: ['M4.5 9.5h3.5L12.5 6v12L8 14.5H4.5z', 'M16 9a4 4 0 0 1 0 6', 'M18.5 6.5a7.5 7.5 0 0 1 0 11'],
  basura: ['M5 7h14', 'M9.5 7V4.5h5V7', 'M7 7l.8 12.5h8.4L17 7'],
  logo: ['M6.5 20.5h11.5v-2.6c0-5.2-1.8-9-6-10.8L10.6 4.6 9 7.1C6.4 8.3 4.4 10.6 3.8 13.4l2.4 1.4 2.9-1.9c.7 1.6-.3 3.2-1.6 4.7z'],
  caballo: ['M7 20.5h11v-2.4c0-5-1.7-8.6-5.7-10.3L11 5 9.6 7.3C7.2 8.4 5.3 10.6 4.8 13.2l2.2 1.3 2.7-1.7c.6 1.5-.3 3.1-1.5 4.5z', 'c:10.6,9.6,.6'],
};

export default function Icono({ nombre, tam = 20, grosor = 1.8, estilo, className = '' }: { nombre: NombreIcono; tam?: number; grosor?: number; estilo?: CSSProperties; className?: string }) {
  return (
    <svg
      className={`ico ico-${nombre} ${className}`}
      width={tam}
      height={tam}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={estilo}
      fill={nombre === 'logo' ? 'currentColor' : 'none'}
    >
      {TRAZOS[nombre].map((d, i) => {
        if (d.startsWith('c:')) {
          const [cx, cy, r] = d.slice(2).split(',').map(Number);
          return <circle key={i} cx={cx} cy={cy} r={r} fill={r < 1 ? 'currentColor' : undefined} />;
        }
        return <path key={i} d={d} />;
      })}
    </svg>
  );
}
