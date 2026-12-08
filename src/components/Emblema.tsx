// Emblema de cada curso de aperturas: un tablerito con la posición que define la apertura
// (las jugadas que comparten todas sus líneas), con la última jugada resaltada.
// Así cada apertura tiene su "logo" propio sin dibujar uno a mano.
import { leerLinea } from '../chess/lineas';
import { CBURNETT } from '../chess/piezas-base';
import type { CursoApertura } from '../content/tipos';

interface Clave {
  fen: string;
  desde?: string;
  hasta?: string;
}

const cache = new Map<string, Clave>();
const ROL: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const urls: Record<string, string> = {};
const urlPieza = (k: string) => (urls[k] ??= 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(CBURNETT[k]));

/** Posición clave del curso: el tramo inicial común a todas sus líneas (mínimo 2 jugadas). */
export function posicionClave(curso: CursoApertura): Clave {
  const guardada = cache.get(curso.id);
  if (guardada) return guardada;
  const lineas = curso.capitulos.flatMap((c) => c.lineas.map((l) => leerLinea(l.pgn).jugadas)).filter((j) => j.length);
  let n = 0;
  if (lineas.length) {
    const base = lineas[0];
    while (n < base.length && lineas.every((l) => l[n]?.san === base[n].san)) n++;
    n = Math.max(n, Math.min(2, base.length));
  }
  const j = lineas[0]?.[n - 1];
  const r: Clave = j ? { fen: j.fenDespues, desde: j.uci.slice(0, 2), hasta: j.uci.slice(2, 4) } : { fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' };
  cache.set(curso.id, r);
  return r;
}

export default function Emblema({ curso, tam = 76 }: { curso: CursoApertura; tam?: number }) {
  const { fen, desde, hasta } = posicionClave(curso);
  const negras = curso.color === 'black';
  const filas = fen.split(' ')[0].split('/');
  const casillas = [];
  const piezas = [];
  for (let f = 0; f < 8; f++) {
    let c = 0;
    for (const ch of filas[f]) {
      if (/\d/.test(ch)) {
        c += +ch;
        continue;
      }
      const x = negras ? 7 - c : c;
      const y = negras ? 7 - f : f;
      const clave = (ch === ch.toUpperCase() ? 'w' : 'b') + ROL[ch.toLowerCase()];
      piezas.push(<image key={`${f}-${c}`} href={urlPieza(clave)} x={x} y={y} width={1} height={1} />);
      c++;
    }
  }
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      const col = negras ? 7 - x : x;
      const fila = negras ? y + 1 : 8 - y;
      const sq = 'abcdefgh'[col] + fila;
      const marcada = sq === desde || sq === hasta;
      casillas.push(<rect key={sq} x={x} y={y} width={1} height={1} className={marcada ? 'emb-marca' : (x + y) % 2 ? 'emb-oscura' : 'emb-clara'} />);
    }
  return (
    <svg className="emblema" width={tam} height={tam} viewBox="0 0 8 8" role="img" aria-label={`Posición de ${curso.nombre}`}>
      {casillas}
      {piezas}
    </svg>
  );
}
