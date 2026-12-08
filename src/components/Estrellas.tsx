// Ejercicio para aprender cómo se mueve cada pieza: llevar la pieza a todas las estrellas.
// No usa las reglas completas (no hace falta que haya reyes): calcula a mano las casillas
// a las que puede ir la pieza blanca.
import { useMemo, useState } from 'react';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { estrellas as formasEstrella } from '../chess/Board';
import { sonar } from '../chess/sonido';
import Icono from './Icono';

type Tablero8 = (string | null)[][]; // [fila 0 = rank 8][columna 0 = a]

function leer(fen: string): Tablero8 {
  return fen
    .split(' ')[0]
    .split('/')
    .map((f) => {
      const fila: (string | null)[] = [];
      for (const ch of f) {
        if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) fila.push(null);
        else fila.push(ch);
      }
      return fila;
    });
}

function escribir(t: Tablero8): string {
  return (
    t
      .map((fila) => {
        let s = '';
        let vacias = 0;
        for (const c of fila) {
          if (!c) vacias++;
          else {
            if (vacias) s += vacias;
            vacias = 0;
            s += c;
          }
        }
        return s + (vacias ? vacias : '');
      })
      .join('/') + ' w - - 0 1'
  );
}

const aCasilla = (f: number, c: number) => ('abcdefgh'[c] + (8 - f)) as Key;
const deCasilla = (k: string) => [8 - +k[1], 'abcdefgh'.indexOf(k[0])] as const;

/** Casilla de la pieza que mueve el alumno: la primera blanca que no sea peón (los peones son obstáculos). */
function piezaPrincipal(t: Tablero8): [number, number] | null {
  let peon: [number, number] | null = null;
  for (let f = 0; f < 8; f++)
    for (let c = 0; c < 8; c++) {
      const p = t[f][c];
      if (!p || p !== p.toUpperCase()) continue;
      if (p !== 'P') return [f, c];
      peon ??= [f, c];
    }
  return peon;
}

function destinos(t: Tablero8): Map<Key, Key[]> {
  const res = new Map<Key, Key[]>();
  const principal = piezaPrincipal(t);
  if (!principal) return res;
  {
    const [f, c] = principal;
    {
      const p = t[f][c]!;
      const lista: Key[] = [];
      const libre = (ff: number, cc: number) => ff >= 0 && ff < 8 && cc >= 0 && cc < 8;
      const puede = (ff: number, cc: number) => libre(ff, cc) && (!t[ff][cc] || t[ff][cc] === t[ff][cc]!.toLowerCase());
      const deslizar = (dirs: number[][]) => {
        for (const [df, dc] of dirs) {
          let ff = f + df, cc = c + dc;
          while (libre(ff, cc)) {
            if (t[ff][cc]) {
              if (t[ff][cc] === t[ff][cc]!.toLowerCase()) lista.push(aCasilla(ff, cc));
              break;
            }
            lista.push(aCasilla(ff, cc));
            ff += df;
            cc += dc;
          }
        }
      };
      const RECTAS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
      switch (p) {
        case 'R': deslizar(RECTAS); break;
        case 'B': deslizar(DIAG); break;
        case 'Q': deslizar([...RECTAS, ...DIAG]); break;
        case 'K':
          for (const [df, dc] of [...RECTAS, ...DIAG]) if (puede(f + df, c + dc)) lista.push(aCasilla(f + df, c + dc));
          break;
        case 'N':
          for (const [df, dc] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]])
            if (puede(f + df, c + dc)) lista.push(aCasilla(f + df, c + dc));
          break;
        case 'P':
          if (libre(f - 1, c) && !t[f - 1][c]) {
            lista.push(aCasilla(f - 1, c));
            if (f === 6 && !t[f - 2][c]) lista.push(aCasilla(f - 2, c));
          }
          for (const dc of [-1, 1]) if (libre(f - 1, c + dc) && t[f - 1][c + dc] && t[f - 1][c + dc] === t[f - 1][c + dc]!.toLowerCase()) lista.push(aCasilla(f - 1, c + dc));
          break;
      }
      if (lista.length) res.set(aCasilla(f, c), lista);
    }
  }
  return res;
}

interface Props {
  fen: string;
  estrellas: string[];
  maxJugadas?: number;
  alTerminar: (ok: boolean) => void;
}

export default function Estrellas({ fen: fenInicial, estrellas, maxJugadas, alTerminar }: Props) {
  const [t, setT] = useState(() => leer(fenInicial));
  const [faltan, setFaltan] = useState(estrellas);
  const [jugadas, setJugadas] = useState(0);
  const [rev, setRev] = useState(0);
  const fen = escribir(t);
  const dests = useMemo(() => destinos(t), [t]);
  const terminado = faltan.length === 0;

  function alMover(desde: string, hasta: string) {
    const [f1, c1] = deCasilla(desde);
    const [f2, c2] = deCasilla(hasta);
    const n = t.map((fila) => fila.slice());
    let pieza = n[f1][c1];
    // Un peón que llega al final se convierte en dama.
    if (pieza === 'P' && f2 === 0) pieza = 'Q';
    n[f2][c2] = pieza;
    n[f1][c1] = null;
    setT(n);
    const quedan = faltan.filter((e) => e !== hasta);
    if (quedan.length < faltan.length) sonar('bien');
    setFaltan(quedan);
    setJugadas(jugadas + 1);
    if (!quedan.length) alTerminar(true);
  }

  function reiniciar() {
    setT(leer(fenInicial));
    setFaltan(estrellas);
    setJugadas(0);
    setRev((r) => r + 1);
  }

  return (
    <div>
      <Tablero fen={fen} mueve={terminado ? undefined : 'white'} destinos={dests} formas={formasEstrella(faltan)} alMover={alMover} rev={rev} coordenadas />
      <div className="fila" style={{ marginTop: 8, justifyContent: 'space-between' }}>
        <span className="chico">
          {terminado ? (
            <b style={{ color: 'var(--bien)' }}>
              ¡Todas! En {jugadas} jugadas{maxJugadas && jugadas > maxJugadas ? ` (se puede en ${maxJugadas}: ¿te animás?)` : maxJugadas ? ' — perfecto.' : '.'}
            </b>
          ) : (
            <>
              Estrellas: {estrellas.length - faltan.length} / {estrellas.length} · Jugadas: {jugadas}
              {maxJugadas ? ` (mínimo posible: ${maxJugadas})` : ''}
            </>
          )}
        </span>
        <button className="boton chico" onClick={reiniciar}>
          <Icono nombre="repaso" tam={15} /> Reiniciar
        </button>
      </div>
    </div>
  );
}
