// Índice del curso: el orden de los módulos es el orden recomendado de estudio.
import type { Leccion, Modulo } from '../tipos';
import { fundamentos } from './m1-fundamentos';
import { mates } from './m2-mates';
import { principiosApertura } from './m3-apertura';
import { tactica } from './m4-tactica';
import { finales } from './m5-finales';
import { estrategia } from './m6-estrategia';
import { pensar } from './m7-pensar';

export const MODULOS: Modulo[] = [fundamentos, mates, principiosApertura, tactica, finales, estrategia, pensar];

export const TODAS_LAS_LECCIONES: { leccion: Leccion; modulo: Modulo }[] = MODULOS.flatMap((modulo) =>
  modulo.lecciones.map((leccion) => ({ leccion, modulo })),
);

export function buscarLeccion(id: string) {
  return TODAS_LAS_LECCIONES.find((x) => x.leccion.id === id);
}

export function siguienteLeccion(id: string): Leccion | undefined {
  const i = TODAS_LAS_LECCIONES.findIndex((x) => x.leccion.id === id);
  return TODAS_LAS_LECCIONES[i + 1]?.leccion;
}
