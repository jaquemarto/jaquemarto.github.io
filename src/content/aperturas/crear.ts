import type { CapituloApertura, CursoApertura } from '../tipos';

export function capitulo(id: string, nombre: string, intro: string, estudios: [string, string][]): CapituloApertura {
  return {
    id, nombre, intro,
    lineas: estudios.map(([nombre, pgn], i) => ({ id: id + '-' + (i + 1), nombre, pgn })),
  };
}

export function curso(color: CursoApertura['color'], id: string, nombre: string, nivel: CursoApertura['nivel'],
  resumen: string, ideas: string[], capitulos: CapituloApertura[]): CursoApertura {
  return { id, nombre, color, nivel, resumen, ideas, capitulos };
}
