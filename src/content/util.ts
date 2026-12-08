// Ayudas para escribir contenido sin tener que armar FEN a mano.
import { Chess } from 'chess.js';

/**
 * Devuelve el FEN después de una secuencia de jugadas desde la posición inicial.
 * Ejemplo: desde('1.e4 e5 2.Nf3 Nc6') — así no hay que escribir el FEN a mano.
 */
export function desde(jugadas: string): string {
  const c = new Chess();
  const lista = jugadas
    .replace(/\{[^}]*\}/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\d+\.(\.\.)?/, ''))
    .filter((t) => t && !/^\d+\.*$/.test(t));
  for (const j of lista) c.move(j);
  return c.fen();
}
