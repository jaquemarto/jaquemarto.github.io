// Pistas "que hacen pensar": Stockfish encuentra la mejor jugada y acá la traducimos a una idea
// en palabras (horquilla, pieza colgada, mate, jaque, desarrollo…) sin decir la jugada.
// Nivel 1: la idea. Nivel 2: qué pieza mover. Nivel 3: la jugada (flecha).
import { Chess, type Square, type PieceSymbol, type Color as ColorCorto } from 'chess.js';
import { motor, chancesGanar, type LineaMotor } from './engine';
import { VALOR_PIEZA, jugar, uciAObjeto } from './util';

export interface Pista {
  idea: string;
  pieza: string; // casilla de la pieza que conviene mover
  jugada: string; // UCI
  san: string;
  eval?: LineaMotor;
}

const NOMBRE: Record<PieceSymbol, string> = { p: 'peón', n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey' };
const CON_ARTICULO: Record<PieceSymbol, string> = { p: 'tu peón', n: 'tu caballo', b: 'tu alfil', r: 'tu torre', q: 'tu dama', k: 'tu rey' };

/** Piezas que ataca la pieza de `casilla` (como si fuera su turno otra vez). */
function atacadasPor(c: Chess, casilla: Square): { sq: Square; tipo: PieceSymbol }[] {
  const partes = c.fen().split(' ');
  partes[1] = partes[1] === 'w' ? 'b' : 'w';
  partes[3] = '-';
  let x: Chess;
  try {
    x = new Chess(partes.join(' '), { skipValidation: true });
  } catch {
    return [];
  }
  const res: { sq: Square; tipo: PieceSymbol }[] = [];
  const pieza = x.get(casilla);
  if (!pieza) return res;
  // Incluye al rey rival (con skipValidation, los "jaques" aparecen como capturas del rey).
  for (const m of x.moves({ square: casilla, verbose: true })) if (m.captured) res.push({ sq: m.to as Square, tipo: m.captured });
  const rey = x.findPiece({ type: 'k', color: pieza.color === 'w' ? 'b' : 'w' })[0];
  if (rey && x.attackers(rey, pieza.color).includes(casilla) && !res.some((r) => r.sq === rey)) res.push({ sq: rey, tipo: 'k' });
  return res;
}

/** Piezas de `color` que están en peligro: atacadas y sin defensa, o atacadas por algo que vale menos. */
export function piezasEnPeligro(fen: string, color: ColorCorto): Square[] {
  const c = new Chess(fen);
  const rival = color === 'w' ? 'b' : 'w';
  const res: Square[] = [];
  for (const fila of c.board())
    for (const p of fila) {
      if (!p || p.color !== color || p.type === 'k') continue;
      const atacantes = c.attackers(p.square, rival);
      if (!atacantes.length) continue;
      const defendida = c.isAttacked(p.square, color);
      const menor = Math.min(...atacantes.map((s) => VALOR_PIEZA[c.get(s)!.type] || 100));
      if (!defendida || menor < VALOR_PIEZA[p.type]) res.push(p.square);
    }
  return res;
}

function zona(casilla: string): string {
  const col = casilla[0];
  if ('abc'.includes(col)) return 'el flanco de dama';
  if ('fgh'.includes(col)) return 'el flanco de rey';
  return 'el centro';
}

/** Arma la pista para quien mueve en `fen`. */
export async function calcularPista(fen: string): Promise<Pista | null> {
  const r = await motor().analizar(fen, { profundidad: 14, multipv: 2 });
  const mejor = r.lineas[0];
  if (!mejor?.pv[0]) return null;
  const uci = mejor.pv[0];
  const c = new Chess(fen);
  const yo = c.turn();
  const antes = new Chess(fen);
  const m = jugar(c, uciAObjeto(uci));
  if (!m) return null;
  const base = { pieza: m.from, jugada: uci, san: m.san, eval: mejor };
  const mateParaMi = mejor.mate !== undefined && (yo === 'w' ? mejor.mate > 0 : mejor.mate < 0) ? Math.abs(mejor.mate) : 0;

  // 1) Mate
  if (mateParaMi === 1) return { ...base, idea: '¡Hay jaque mate en una jugada! Revisá todos tus jaques: uno de ellos no tiene respuesta.' };
  if (mateParaMi > 1 && mateParaMi <= 5)
    return { ...base, idea: `Hay un mate forzado en ${mateParaMi} jugadas. Empezá por las jugadas más fuertes: jaques y capturas.` };

  // 2) Peligro propio: si la mejor jugada salva una pieza colgada
  const enPeligro = piezasEnPeligro(fen, yo);
  if (enPeligro.includes(m.from as Square) && !m.captured)
    return { ...base, idea: `Cuidado: ${CON_ARTICULO[m.piece]} está en peligro. Antes de atacar, ponelo a salvo (o defendelo).` };

  // 3) Captura que gana material
  if (m.captured) {
    const defendida = c.isAttacked(m.to as Square, yo === 'w' ? 'b' : 'w');
    if (!defendida) return { ...base, idea: `Hay una pieza rival que se puede comer gratis. ¿Qué piezas del rival están sin defender?` };
    if (VALOR_PIEZA[m.captured] > VALOR_PIEZA[m.piece])
      return { ...base, idea: `Podés cambiar ${CON_ARTICULO[m.piece].replace('tu ', 'un ')} por algo que vale más. Contá atacantes y defensores.` };
  }

  // 4) Horquilla: después de la jugada, la pieza ataca dos cosas valiosas
  const objetivos = atacadasPor(c, m.to as Square).filter(
    (o) => o.tipo === 'k' || VALOR_PIEZA[o.tipo] > VALOR_PIEZA[m.piece] || !c.isAttacked(o.sq, yo === 'w' ? 'b' : 'w'),
  );
  if (objetivos.filter((o) => o.tipo !== 'p').length >= 2) {
    const nombres = objetivos.filter((o) => o.tipo !== 'p').map((o) => NOMBRE[o.tipo]);
    return {
      ...base,
      idea: `Hay una horquilla: ${CON_ARTICULO[m.piece]} puede atacar dos piezas a la vez (${[...new Set(nombres)].join(' y ')}). ¿Desde qué casilla?`,
    };
  }

  // 5) Ataque descubierto: otra pieza propia pasa a atacar algo valioso
  const antesAtaques = new Set<string>();
  for (const fila of antes.board())
    for (const p of fila) if (p && p.color === yo && p.square !== m.from) for (const o of atacadasPor(antes, p.square)) antesAtaques.add(p.square + o.sq);
  for (const fila of c.board())
    for (const p of fila) {
      if (!p || p.color !== yo || p.square === m.to) continue;
      for (const o of atacadasPor(c, p.square))
        if (!antesAtaques.has(p.square + o.sq) && (o.tipo === 'k' || VALOR_PIEZA[o.tipo] >= 3))
          return { ...base, idea: `Moviendo una pieza podés destapar un ataque de ${CON_ARTICULO[p.type]} (ataque descubierto). ¿Qué pieza está estorbando?` };
    }

  // 6) Jaque útil, coronación, enroque, desarrollo
  if (m.san.includes('+')) return { ...base, idea: 'Hay un jaque que te sirve: obliga al rival a responder y te deja algo mejor después. Revisá tus jaques.' };
  if (m.promotion || (m.piece === 'p' && (m.to[1] === '7' || m.to[1] === '2')))
    return { ...base, idea: 'Tenés un peón que quiere coronar. ¿Puede avanzar sin que lo coman?' };
  if (m.san.startsWith('O-O')) return { ...base, idea: 'Es un buen momento para poner tu rey a salvo.' };
  const numero = +fen.split(' ')[5];
  const filaInicial = yo === 'w' ? '1' : '8';
  if (numero <= 12 && (m.piece === 'n' || m.piece === 'b') && m.from[1] === filaInicial)
    return { ...base, idea: 'Pensá en el desarrollo: ¿qué pieza todavía no salió a jugar?' };

  // 7) Amenaza del rival (la jugada defiende algo)
  if (enPeligro.length) return { ...base, idea: 'El rival te está amenazando algo. ¿Qué quiere hacer con su última jugada? Defendete primero.' };

  // 8) Nada táctico: plan
  const ventaja = chancesGanar(mejor) * (yo === 'w' ? 1 : -1);
  const tono = ventaja > 0.5 ? 'Vas ganando: simplificá y no regales nada. ' : ventaja < -0.5 ? 'Estás en problemas: buscá complicar y defender. ' : '';
  return { ...base, idea: `${tono}No hay nada táctico urgente. Buscá mejorar tu pieza más pasiva; la acción está en ${zona(m.to)}.` };
}

/** Diferencia de chances de ganar (para quien movió) entre antes y después de una jugada. */
export async function perdidaDeJugada(fenAntes: string, fenDespues: string): Promise<{ perdida: number; mejor: string; explicacion: string }> {
  const yo = fenAntes.split(' ')[1] as ColorCorto;
  const [a, d] = [await motor().analizar(fenAntes, { profundidad: 11 }), await finalOAnalisis(fenDespues)];
  const wcA = chancesGanar(a.lineas[0]) * (yo === 'w' ? 1 : -1);
  const wcD = chancesGanar(d) * (yo === 'w' ? 1 : -1);
  return { perdida: wcA - wcD, mejor: a.mejor, explicacion: explicarError(fenDespues, yo, d) };
}

/** Por qué una jugada es un error, en palabras (sin decir la respuesta del rival). */
function explicarError(fenDespues: string, yo: ColorCorto, ev?: { cp?: number; mate?: number }): string {
  const mateRival = ev?.mate !== undefined && (yo === 'w' ? ev.mate < 0 : ev.mate > 0) ? Math.abs(ev.mate) : 0;
  if (mateRival === 1) return '¡El rival puede darte jaque mate en una jugada!';
  if (mateRival > 1) return `El rival tiene un ataque que termina en mate (en ${mateRival}).`;
  const c = new Chess(fenDespues);
  const peligro = piezasEnPeligro(fenDespues, yo)
    .map((s) => ({ s, p: c.get(s)! }))
    .sort((x, y) => VALOR_PIEZA[y.p.type] - VALOR_PIEZA[x.p.type]);
  if (peligro.length) return `Fijate: ${CON_ARTICULO[peligro[0].p.type]} de ${peligro[0].s} queda en peligro.`;
  return 'El rival tiene una respuesta muy fuerte. ¿Cuál puede ser?';
}

async function finalOAnalisis(fen: string): Promise<{ cp?: number; mate?: number } | undefined> {
  const c = new Chess(fen);
  if (c.isCheckmate()) return { mate: c.turn() === 'w' ? -1 : 1 };
  if (c.isDraw()) return { cp: 0 };
  return (await motor().analizar(fen, { profundidad: 11 })).lineas[0];
}
