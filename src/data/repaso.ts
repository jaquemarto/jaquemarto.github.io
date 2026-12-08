// Ayudas para el repaso espaciado de aperturas: lista de todas las líneas y cuáles tocan hoy.
import { CURSOS } from '../content/aperturas';
import type { CapituloApertura, CursoApertura, LineaApertura } from '../content/tipos';
import type { Progreso } from '../store/progreso';

export interface LineaRef {
  curso: CursoApertura;
  capitulo: CapituloApertura;
  linea: LineaApertura;
  clave: string; // "curso/linea"
}

export function lineasDe(curso: CursoApertura): LineaRef[] {
  return curso.capitulos.flatMap((capitulo) =>
    capitulo.lineas.map((linea) => ({ curso, capitulo, linea, clave: `${curso.id}/${linea.id}` })),
  );
}

export function todasLasLineas(): LineaRef[] {
  return CURSOS.flatMap(lineasDe);
}

/** Líneas ya aprendidas cuyo repaso está vencido. */
export function pendientes(p: Progreso, lista = todasLasLineas()): LineaRef[] {
  const ahora = Date.now();
  return lista.filter((l) => {
    const t = p.aperturas[l.clave];
    return t && t.caja > 0 && t.proxima <= ahora;
  });
}

export function cantidadPendiente(p: Progreso): number {
  const ahora = Date.now();
  return Object.values(p.aperturas).filter(t => t.caja > 0 && t.proxima <= ahora).length;
}

/** Líneas que todavía no aprendiste, en el orden del curso. */
export function nuevas(p: Progreso, lista: LineaRef[]): LineaRef[] {
  return lista.filter((l) => !p.aperturas[l.clave]?.caja);
}

export function aprendidas(p: Progreso, lista: LineaRef[]): number {
  return lista.filter((l) => (p.aperturas[l.clave]?.caja ?? 0) > 0).length;
}

/** Texto amable de cuándo toca el próximo repaso. */
export function cuando(ms: number): string {
  const d = ms - Date.now();
  if (d <= 0) return 'ahora';
  const h = d / 3600_000;
  if (h < 1) return `en ${Math.ceil(d / 60_000)} min`;
  if (h < 24) return `en ${Math.round(h)} h`;
  return `en ${Math.round(h / 24)} días`;
}
