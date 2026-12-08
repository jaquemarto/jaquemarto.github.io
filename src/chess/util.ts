// Utilidades de ajedrez compartidas por toda la app.
import { Chess, type Move, type Square } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';

export type Color = 'white' | 'black';

export const FEN_INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/** Casillas destino legales para el tablero (formato que pide chessground). */
export function destinos(chess: Chess): Map<Key, Key[]> {
  const dests = new Map<Key, Key[]>();
  for (const m of chess.moves({ verbose: true })) {
    const lista = dests.get(m.from as Key) ?? [];
    if (!lista.includes(m.to as Key)) lista.push(m.to as Key);
    dests.set(m.from as Key, lista);
  }
  return dests;
}

export function turno(chess: Chess): Color {
  return chess.turn() === 'w' ? 'white' : 'black';
}

export function colorDeFen(fen: string): Color {
  return fen.split(' ')[1] === 'b' ? 'black' : 'white';
}

export function opuesto(c: Color): Color {
  return c === 'white' ? 'black' : 'white';
}

/** ¿Este movimiento de origen a destino es una coronación? */
export function esCoronacion(chess: Chess, from: string, to: string): boolean {
  return chess
    .moves({ verbose: true })
    .some((m) => m.from === from && m.to === to && !!m.promotion);
}

/** Intenta jugar un movimiento; devuelve el Move o null si es ilegal. */
export function jugar(chess: Chess, mov: string | { from: string; to: string; promotion?: string }): Move | null {
  try {
    return chess.move(mov as never);
  } catch {
    return null;
  }
}

/** Convierte 'e2e4' / 'e7e8q' en objeto movimiento. */
export function uciAObjeto(uci: string) {
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci.length > 4 ? uci[4] : undefined };
}

/** SAN de una jugada UCI en una posición. */
export function uciASan(fen: string, uci: string): string {
  const c = new Chess(fen);
  const m = jugar(c, uciAObjeto(uci));
  return m ? m.san : uci;
}

/** Convierte una lista de UCI en SAN a partir de un FEN. */
export function pvASan(fen: string, pv: string[], max = 12): string[] {
  const c = new Chess(fen);
  const out: string[] = [];
  for (const u of pv.slice(0, max)) {
    const m = jugar(c, uciAObjeto(u));
    if (!m) break;
    out.push(m.san);
  }
  return out;
}

const FIGURAS: Record<string, string> = { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘' };

/** Notación con figuritas: Nf3 → ♘f3 (independiente del idioma). */
export function figurita(san: string): string {
  return san.replace(/^[KQRBN]/, (l) => FIGURAS[l]).replace(/=([QRBN])/, (_, l) => '=' + FIGURAS[l]);
}

/** Texto de una secuencia de jugadas con números: "1.e4 e5 2.♘f3". */
export function textoJugadas(sans: string[], fenInicial = FEN_INICIAL): string {
  const partes = fenInicial.split(' ');
  let num = parseInt(partes[5] ?? '1', 10) || 1;
  let blancas = partes[1] !== 'b';
  const out: string[] = [];
  sans.forEach((s, i) => {
    if (blancas) out.push(`${num}.${figurita(s)}`);
    else {
      out.push(i === 0 ? `${num}...${figurita(s)}` : figurita(s));
      num++;
    }
    blancas = !blancas;
  });
  return out.join(' ');
}

/** Clave de posición sin contadores (sirve para buscar aperturas por posición). */
export function epd(fen: string): string {
  return fen.split(' ').slice(0, 4).join(' ');
}

export function ultimaJugada(chess: Chess): Key[] | undefined {
  const h = chess.history({ verbose: true });
  const m = h[h.length - 1];
  return m ? [m.from as Key, m.to as Key] : undefined;
}

/** Normaliza SAN para comparar (quita +, #, !, ?). */
export function sanLimpio(s: string): string {
  return s.replace(/[+#!?]/g, '');
}

export function mismoSan(a: string, b: string): boolean {
  return sanLimpio(a) === sanLimpio(b);
}

export const VALOR_PIEZA: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

/** Material de cada bando (en puntos). */
export function material(chess: Chess) {
  let w = 0, b = 0;
  for (const fila of chess.board()) for (const p of fila) if (p) (p.color === 'w' ? (w += VALOR_PIEZA[p.type]) : (b += VALOR_PIEZA[p.type]));
  return { w, b };
}

export function casillaRey(chess: Chess, color: 'w' | 'b'): Square | undefined {
  for (const fila of chess.board()) for (const p of fila) if (p && p.type === 'k' && p.color === color) return p.square;
  return undefined;
}

/** Mezcla un array (Fisher–Yates). */
export function mezclar<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
