// Progreso del alumno. Se guarda en el navegador (localStorage) y se puede exportar/importar
// como archivo JSON desde Ajustes, para pasarlo a otra computadora.
import { useSyncExternalStore } from 'react';

export interface TarjetaLinea {
  caja: number; // 0 = nueva; sube con cada acierto
  proxima: number; // fecha (ms) del próximo repaso
  aciertos: number;
  errores: number;
}

export interface Dia {
  lecciones: number;
  puzzles: number;
  puzzlesBien: number;
  repasos: number;
  nuevas: number;
  finales: number;
  partidas: number;
}

export interface PartidaGuardada {
  fecha: string;
  nivel: number;
  color: 'white' | 'black';
  resultado: 'gane' | 'perdi' | 'tablas' | 'abandonada';
  pgn: string;
  fenInicial?: string;
  /** 'dos' = partida entre dos personas en el mismo tablero. */
  modo?: 'dos';
  nombres?: { white: string; black: string };
}

export interface Progreso {
  version: 1;
  lecciones: Record<string, { fecha: string }>;
  aperturas: Record<string, TarjetaLinea>; // clave: "curso/linea"
  aperturasPlanes: Record<string, true>;
  puzzles: {
    rating: number;
    resueltos: number;
    fallados: number;
    racha: number;
    vistos: string[];
    historial: { id: string; ok: boolean; rating: number; fecha: string }[];
  };
  finales: Record<string, { fecha: string; intentos: number }>;
  partidas: PartidaGuardada[];
  diario: Record<string, Dia>;
  ajustes: Ajustes;
}

export interface Ajustes {
  sonido: boolean;
  /** Claro / oscuro / según el sistema. */
  tema: 'auto' | 'claro' | 'oscuro';
  /** Estilo de la app: clásico, rosa, inspirado en Olivia Rodrigo o en Van Gogh. */
  estilo: 'clasico' | 'rosa' | 'olivia' | 'vangogh';
  tablero: string; // id de TABLEROS (src/chess/skins.ts)
  piezas: string; // id de PIEZAS
  coordenadas: boolean;
  /** Pintar de rojo suave la casilla del rey en jaque. */
  marcarJaque: boolean;
  reiniciarLineaAlFallar: boolean;
  minutosDiarios: number;
  /** Nombre para el saludo de la pantalla Hoy (opcional). */
  nombre: string;
}

const CLAVE = 'escuela-ajedrez.progreso.v1';

function vacio(): Progreso {
  return {
    version: 1,
    lecciones: {},
    aperturas: {},
    aperturasPlanes: {},
    puzzles: { rating: 800, resueltos: 0, fallados: 0, racha: 0, vistos: [], historial: [] },
    finales: {},
    partidas: [],
    diario: {},
    ajustes: { sonido: true, tema: 'auto', estilo: 'clasico', tablero: 'verde', piezas: 'x:monarchy', coordenadas: true, marcarJaque: false, reiniciarLineaAlFallar: true, minutosDiarios: 60, nombre: '' },
  };
}

function cargar(): Progreso {
  try {
    const t = localStorage.getItem(CLAVE);
    if (!t) return vacio();
    const p = JSON.parse(t);
    const v = vacio();
    const ajustes = { ...v.ajustes, ...p.ajustes };
    if (ajustes.tablero === 'madera' && !p.ajustes?.piezas) ajustes.tablero = 'verde'; // valor de la primera versión
    return { ...v, ...p, puzzles: { ...v.puzzles, ...p.puzzles }, aperturasPlanes: p.aperturasPlanes ?? {}, ajustes };
  } catch {
    return vacio();
  }
}

let estado: Progreso = cargar();
const oyentes = new Set<() => void>();

export function leerProgreso(): Progreso {
  return estado;
}

/** Cambia el progreso (recibe una función que modifica una copia) y lo guarda. */
export function cambiarProgreso(f: (p: Progreso) => void) {
  const copia: Progreso = structuredClone(estado);
  f(copia);
  estado = copia;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    /* almacenamiento lleno o bloqueado */
  }
  oyentes.forEach((o) => o());
}

export function useProgreso(): Progreso {
  return useSyncExternalStore(
    (o) => {
      oyentes.add(o);
      return () => oyentes.delete(o);
    },
    () => estado,
  );
}

export function hoy(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function sumarActividad(p: Progreso, campo: keyof Dia, n: number) {
  const d = (p.diario[hoy()] ??= { lecciones: 0, puzzles: 0, puzzlesBien: 0, repasos: 0, nuevas: 0, finales: 0, partidas: 0 });
  d[campo] += n;
}

/** Suma a los contadores de hoy (para el plan diario). */
export function sumarHoy(campo: keyof Dia, n = 1) {
  cambiarProgreso((p) => sumarActividad(p, campo, n));
}

export function diaDeHoy(p: Progreso): Dia {
  return p.diario[hoy()] ?? { lecciones: 0, puzzles: 0, puzzlesBien: 0, repasos: 0, nuevas: 0, finales: 0, partidas: 0 };
}

/** Días seguidos con alguna actividad (hasta hoy o ayer). */
export function rachaDias(p: Progreso): number {
  let n = 0;
  const d = new Date();
  const clave = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  const activo = (k: string) => {
    const v = p.diario[k];
    return !!v && Object.values(v).some((x) => x > 0);
  };
  if (!activo(clave(d))) d.setDate(d.getDate() - 1);
  while (activo(clave(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

// ---------- Repaso espaciado de aperturas (estilo Chessable) ----------
// Intervalos por caja: 4 h, 1 día, 3 días, 1 semana, 2 semanas, 1 mes, 3 meses, 6 meses.
const HORA = 3600_000;
export const INTERVALOS = [0, 4 * HORA, 24 * HORA, 72 * HORA, 168 * HORA, 336 * HORA, 720 * HORA, 2160 * HORA, 4320 * HORA];

export function registrarRepaso(clave: string, sinErrores: boolean) {
  cambiarProgreso((p) => {
    const t = (p.aperturas[clave] ??= { caja: 0, proxima: 0, aciertos: 0, errores: 0 });
    sumarActividad(p, t.caja ? 'repasos' : 'nuevas', 1);
    if (sinErrores) {
      t.caja = Math.min(t.caja + 1, INTERVALOS.length - 1);
      t.aciertos++;
    } else {
      t.caja = 1;
      t.errores++;
    }
    t.proxima = Date.now() + INTERVALOS[t.caja];
  });
}

export function exportarProgreso(): string {
  return JSON.stringify(estado, null, 1);
}

export function importarProgreso(texto: string) {
  const p = JSON.parse(texto);
  if (p.version !== 1) throw new Error('Archivo de progreso no reconocido');
  cambiarProgreso((x) => Object.assign(x, p, { aperturasPlanes: p.aperturasPlanes ?? {}, ajustes: { ...vacio().ajustes, ...p.ajustes } }));
}

export function borrarProgreso() {
  cambiarProgreso((x) => Object.assign(x, vacio()));
}
