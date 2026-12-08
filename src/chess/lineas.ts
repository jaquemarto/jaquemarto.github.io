// Lee las líneas de apertura escritas como texto: "1.e4 {comentario [%cal Ge2e4]} e5 2.Nf3 ..."
import { Chess } from 'chess.js';
import { FEN_INICIAL, jugar } from './util';

export interface Nota {
  texto: string;
  formas: string[];
}

export interface JugadaLinea {
  san: string; // SAN tal como lo devuelve chess.js (con + o #)
  uci: string;
  fenAntes: string;
  fenDespues: string;
  nota?: Nota;
}

export interface LineaLeida {
  intro?: Nota;
  jugadas: JugadaLinea[];
  error?: string;
}

function leerNota(t: string): Nota {
  const formas: string[] = [];
  const texto = t
    .replace(/\[%(cal|csl)\s+([^\]]*)\]/g, (_, _tipo, lista: string) => {
      formas.push(...lista.split(',').map((s) => s.trim()).filter(Boolean));
      return '';
    })
    .replace(/\s+/g, ' ')
    .trim();
  return { texto, formas };
}

/** Separa el texto en jugadas y comentarios, y valida cada jugada con las reglas. */
export function leerLinea(pgn: string, fenInicial = FEN_INICIAL): LineaLeida {
  const fichas: { tipo: 'jugada' | 'nota'; valor: string }[] = [];
  const re = /\{([^}]*)\}|([^\s{}]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(pgn))) {
    if (m[1] !== undefined) fichas.push({ tipo: 'nota', valor: m[1] });
    else {
      const t = m[2].replace(/^\d+\.(\.\.)?/, '');
      if (t && !/^\d+\.*$/.test(t) && !['*', '1-0', '0-1', '1/2-1/2'].includes(t)) fichas.push({ tipo: 'jugada', valor: t });
    }
  }
  const chess = new Chess(fenInicial);
  const res: LineaLeida = { jugadas: [] };
  for (const f of fichas) {
    if (f.tipo === 'nota') {
      const nota = leerNota(f.valor);
      const ultima = res.jugadas[res.jugadas.length - 1];
      if (ultima) ultima.nota = ultima.nota ? { texto: ultima.nota.texto + ' ' + nota.texto, formas: [...ultima.nota.formas, ...nota.formas] } : nota;
      else res.intro = nota;
      continue;
    }
    const antes = chess.fen();
    const mov = jugar(chess, f.valor.replace(/[!?]+$/, ''));
    if (!mov) {
      res.error = `Jugada ilegal "${f.valor}" después de ${res.jugadas.length} medias jugadas`;
      break;
    }
    res.jugadas.push({ san: mov.san, uci: mov.lan, fenAntes: antes, fenDespues: chess.fen() });
  }
  return res;
}
