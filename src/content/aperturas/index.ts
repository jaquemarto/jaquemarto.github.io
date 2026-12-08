// Todos los cursos de aperturas. Para sumar uno nuevo: crear el archivo y agregarlo a la lista.
import type { CursoApertura } from '../tipos';
import { italiana } from './italiana';
import { alapin } from './alapin';
import { blancasOtras } from './blancas-otras';
import { londres } from './londres';
import { caroKann } from './caro-kann';
import { eslava } from './eslava';

import { repertoriosBlancas } from './repertorios-blancas';
import { repertoriosNegras } from './repertorios-negras';

export const CURSOS: CursoApertura[] = [italiana, alapin, blancasOtras, caroKann, eslava, londres, ...repertoriosBlancas, ...repertoriosNegras];

export function buscarCurso(id: string) {
  return CURSOS.find((c) => c.id === id);
}
