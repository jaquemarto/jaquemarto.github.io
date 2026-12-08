import type { CursoApertura, Color } from '../content/tipos';
import type { Apertura } from './nombres';
import type { LineaRef } from './repaso';

export function idVariante(a: Apertura) {
  return a.sans.join('_');
}

export function rutaVariante(a: Apertura, color: Color) {
  return 'aperturas/eco-' + color + '/' + encodeURIComponent(idVariante(a));
}

export function lineaCatalogo(a: Apertura, color: Color): LineaRef {
  const id = idVariante(a);
  let pgn = a.sans.join(' ');
  let intro = a.nombre;
  if (color === 'black' && a.sans.length === 1) {
    const respuesta = a.sans[0] === 'e4' ? 'e5' : 'd5';
    intro = 'La entrada termina con la primera jugada blanca. Para practicar con negras, añadimos una respuesta central de ejemplo.';
    pgn += ' {' + intro + '} ' + respuesta;
  }
  const linea = { id, nombre: a.nombre, pgn };
  const capitulo = { id: a.eco, nombre: a.eco + ' · ' + a.original, intro, lineas: [linea] };
  const curso: CursoApertura = { id: 'eco-' + color, nombre: a.nombre, color, nivel: 'intermedio',
    resumen: intro, ideas: [], capitulos: [capitulo] };
  return { curso, capitulo, linea, clave: curso.id + '/' + id };
}
