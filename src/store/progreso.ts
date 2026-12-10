// Progreso del alumno. Se guarda en el navegador (localStorage) y se puede exportar/importar
// como archivo JSON desde Ajustes. Si la persona entra con su cuenta, src/store/nube.ts además
// lo guarda en Firebase y lo junta con el de sus otros dispositivos (ver fusionarProgreso).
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

export function suscribirProgreso(o: () => void) {
  oyentes.add(o);
  return () => void oyentes.delete(o);
}

export function useProgreso(): Progreso {
  return useSyncExternalStore(suscribirProgreso, () => estado);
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

/** Normaliza un progreso leído de afuera (archivo o nube) con los campos que falten. */
export function normalizarProgreso(p: Partial<Progreso>): Progreso {
  const v = vacio();
  return { ...v, ...p, puzzles: { ...v.puzzles, ...p.puzzles }, aperturasPlanes: p.aperturasPlanes ?? {}, ajustes: { ...v.ajustes, ...p.ajustes } } as Progreso;
}

/** ¿Tiene algo hecho? (para no pisar la nube con un progreso vacío). */
export function tieneActividad(p: Progreso): boolean {
  return (
    Object.keys(p.lecciones).length > 0 ||
    Object.keys(p.aperturas).length > 0 ||
    Object.keys(p.finales).length > 0 ||
    p.partidas.length > 0 ||
    p.puzzles.resueltos + p.puzzles.fallados > 0
  );
}

/**
 * Junta dos progresos sin perder nada: une lecciones, finales y partidas, se queda con la
 * tarjeta de apertura y los puzzles con más práctica y, por día, con el máximo de cada contador.
 * Los ajustes son los de "a". Juntar dos veces lo mismo da el mismo resultado.
 */
export function fusionarProgreso(a: Progreso, b: Progreso): Progreso {
  const r: Progreso = structuredClone(a);
  for (const [k, v] of Object.entries(b.lecciones)) if (!r.lecciones[k] || v.fecha < r.lecciones[k].fecha) r.lecciones[k] = v;
  for (const [k, v] of Object.entries(b.finales)) {
    const x = r.finales[k];
    r.finales[k] = x ? { fecha: x.fecha < v.fecha ? x.fecha : v.fecha, intentos: Math.max(x.intentos, v.intentos) } : v;
  }
  for (const [k, v] of Object.entries(b.aperturas)) {
    const x = r.aperturas[k];
    if (!x || v.aciertos + v.errores > x.aciertos + x.errores || (v.aciertos + v.errores === x.aciertos + x.errores && v.proxima > x.proxima)) r.aperturas[k] = v;
  }
  Object.assign(r.aperturasPlanes, b.aperturasPlanes);
  const pa = r.puzzles, pb = b.puzzles;
  const base = pb.resueltos + pb.fallados > pa.resueltos + pa.fallados ? pb : pa;
  const historial = new Map([...pa.historial, ...pb.historial].map((h) => [h.id + h.fecha, h]));
  r.puzzles = {
    ...base,
    vistos: [...new Set([...pa.vistos, ...pb.vistos])],
    historial: [...historial.values()].sort((x, y) => (x.fecha < y.fecha ? 1 : -1)).slice(0, 300),
  };
  const partidas = new Map([...r.partidas, ...b.partidas].map((x) => [x.fecha + x.pgn, x]));
  r.partidas = [...partidas.values()].sort((x, y) => (x.fecha < y.fecha ? 1 : -1)).slice(0, 60);
  for (const [dia, v] of Object.entries(b.diario)) {
    const x = (r.diario[dia] ??= { ...v });
    for (const c of Object.keys(v) as (keyof Dia)[]) x[c] = Math.max(x[c] ?? 0, v[c] ?? 0);
  }
  return r;
}

/** Reemplaza el progreso entero (lo usa la nube después de juntar). */
export function reemplazarProgreso(p: Progreso) {
  cambiarProgreso((x) => Object.assign(x, p));
}
