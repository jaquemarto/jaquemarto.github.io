// Índice del curso: el orden de los módulos es el orden recomendado de estudio.
import type { Leccion, Modulo } from '../tipos';
import { fundamentos } from './m1-fundamentos';
import { mates } from './m2-mates';
import { principiosApertura } from './m3-apertura';
import { tactica } from './m4-tactica';
import { finales } from './m5-finales';
import { estrategia } from './m6-estrategia';
import { pensar } from './m7-pensar';
import { peonesPiezas } from './m8-peones-piezas';
import { atacar } from './m9-atacar';
import { defender } from './m10-defender';
import { convertir } from './m11-convertir';
import { planes } from './m12-planes';
import { LECCIONES_EXTRA, PASOS_EXTRA } from './extras';

/** Suma a un módulo existente las lecciones y los ejemplos nuevos de extras.ts. */
function ampliar(m: Modulo): Modulo {
  const lecciones = [...m.lecciones, ...(LECCIONES_EXTRA[m.id] ?? [])].map((l) =>
    PASOS_EXTRA[l.id] ? { ...l, pasos: [...l.pasos, ...PASOS_EXTRA[l.id]] } : l,
  );
  return { ...m, lecciones };
}

export const MODULOS: Modulo[] = [fundamentos, mates, principiosApertura, tactica, finales, estrategia, peonesPiezas, atacar, defender, convertir, planes, { ...pensar, titulo: '12. Cómo pensar y cómo mejorar' }].map(ampliar);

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
