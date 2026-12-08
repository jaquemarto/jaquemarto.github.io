// Ejercicio de "encontrá la jugada": sirve para puzzles y para los pasos de las lecciones.
// La solución alterna jugada tuya / respuesta del rival / jugada tuya…
// Cada jugada puede ser SAN (Nf3) o UCI (g1f3), con alternativas separadas por '|'.
// '#' acepta cualquier jugada que dé mate. Un mate siempre se acepta como correcto.
import { useEffect, useRef, useState } from 'react';
import { Chess, type Move } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { flechas } from '../chess/Board';
import { colorDeFen, jugar, mismoSan, opuesto, uciAObjeto, type Color } from '../chess/util';
import { sonar } from '../chess/sonido';

export interface PropsSecuencia {
  fen: string;
  /** Jugada del rival que se juega sola al empezar (puzzles de Lichess). */
  previa?: string;
  solucion: string[];
  orientacion?: Color;
  formas?: string[];
  /** true = si te equivocás podés volver a intentar (lecciones). false = un error y termina (puzzles). */
  reintentos: boolean;
  alTerminar: (ok: boolean) => void;
  /** Cambiar este número muestra la solución completa. */
  verSolucion?: number;
  alCambiarFen?: (fen: string) => void;
}

const ES_UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;

function coincide(alt: string, m: Move, chess: Chess): boolean {
  if (alt === '#') return chess.isCheckmate();
  if (ES_UCI.test(alt)) return m.lan === alt;
  return mismoSan(alt, m.san);
}

/** Convierte una jugada de la solución en objeto jugable desde una posición. */
function aMovimiento(fen: string, alt: string): Move | null {
  const c = new Chess(fen);
  if (alt === '#') {
    for (const m of c.moves({ verbose: true })) {
      c.move(m);
      if (c.isCheckmate()) return m;
      c.undo();
    }
    return null;
  }
  return jugar(c, ES_UCI.test(alt) ? uciAObjeto(alt) : alt);
}

export default function Secuencia(p: PropsSecuencia) {
  const chess = useRef(new Chess(p.fen));
  const [fen, setFen] = useState(p.fen);
  const [ultima, setUltima] = useState<Key[] | undefined>();
  const [paso, setPaso] = useState(0);
  const [estado, setEstado] = useState<'esperando' | 'jugando' | 'bien' | 'mal' | 'fin'>(p.previa ? 'esperando' : 'jugando');
  const [rev, setRev] = useState(0);
  const [errores, setErrores] = useState(0);
  const [pista, setPista] = useState<string[]>([]);
  const vivo = useRef(true);
  const alumno: Color = p.previa ? opuesto(colorDeFen(p.fen)) : colorDeFen(p.fen);

  useEffect(() => {
    vivo.current = true;
    if (p.previa) {
      const t = setTimeout(() => {
        const m = jugar(chess.current, uciAObjeto(p.previa!));
        if (m) setUltima([m.from as Key, m.to as Key]);
        setFen(chess.current.fen());
        setEstado('jugando');
      }, 600);
      return () => {
        clearTimeout(t);
        vivo.current = false;
      };
    }
    return () => {
      vivo.current = false;
    };
  }, []);

  useEffect(() => p.alCambiarFen?.(fen), [fen]);

  // Mostrar la solución completa (cuando el padre lo pide).
  useEffect(() => {
    if (!p.verSolucion) return;
    // Si la última jugada fue el error, se deshace antes de mostrar la solución.
    if (estado === 'mal') chess.current.undo();
    setEstado('fin');
    let i = paso;
    const avanzar = () => {
      if (!vivo.current || i >= p.solucion.length) return;
      const m = aMovimiento(chess.current.fen(), p.solucion[i].split('|')[0]);
      if (!m) return;
      jugar(chess.current, uciAObjeto(m.lan));
      setFen(chess.current.fen());
      setUltima([m.from as Key, m.to as Key]);
      i++;
      setTimeout(avanzar, 700);
    };
    avanzar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.verSolucion]);

  function alMover(desde: string, hasta: string, corona?: string) {
    if (estado !== 'jugando') return;
    const antes = chess.current.fen();
    const m = jugar(chess.current, { from: desde, to: hasta, promotion: corona ?? 'q' });
    if (!m) {
      setRev((r) => r + 1);
      return;
    }
    const esperado = p.solucion[paso] ?? '';
    const ok = chess.current.isCheckmate() || esperado.split('|').some((alt) => coincide(alt, m, chess.current));
    setFen(chess.current.fen());
    setUltima([m.from as Key, m.to as Key]);
    if (!ok) {
      sonar('mal');
      setEstado('mal');
      setErrores((e) => e + 1);
      if (!p.reintentos) {
        p.alTerminar(false);
        return;
      }
      setTimeout(() => {
        if (!vivo.current) return;
        chess.current.load(antes);
        setFen(antes);
        setUltima(undefined);
        setRev((r) => r + 1);
        setEstado('jugando');
        // Después de dos errores, la flecha de la respuesta.
        if (errores + 1 >= 2) {
          const correcta = aMovimiento(antes, esperado.split('|')[0]);
          if (correcta) setPista(['B' + correcta.from + correcta.to]);
        }
      }, 700);
      return;
    }
    setPista([]);
    // ¿Terminó? (mate o fin de la solución)
    if (chess.current.isCheckmate() || paso + 1 >= p.solucion.length) {
      sonar('bien');
      setEstado('fin');
      setPaso(p.solucion.length);
      p.alTerminar(true);
      return;
    }
    setEstado('bien');
    const respuesta = p.solucion[paso + 1].split('|')[0];
    setTimeout(() => {
      if (!vivo.current) return;
      const r = jugar(chess.current, ES_UCI.test(respuesta) ? uciAObjeto(respuesta) : respuesta);
      if (r) {
        setFen(chess.current.fen());
        setUltima([r.from as Key, r.to as Key]);
      }
      setPaso(paso + 2);
      setErrores(0);
      if (paso + 2 >= p.solucion.length) {
        setEstado('fin');
        p.alTerminar(true);
      } else setEstado('jugando');
    }, 450);
  }

  return (
    <div>
      <Tablero
        fen={fen}
        ultima={ultima}
        orientacion={p.orientacion ?? alumno}
        mueve={estado === 'jugando' ? alumno : undefined}
        formas={flechas([...(paso === 0 && estado !== 'mal' ? (p.formas ?? []) : []), ...pista])}
        alMover={alMover}
        rev={rev}
      />
      <div style={{ minHeight: 26, marginTop: 8 }} className="chico">
        {estado === 'esperando' && <span className="suave">Mirá la jugada del rival…</span>}
        {estado === 'jugando' && (
          <span>
            {alumno === 'white' ? 'Juegan blancas' : 'Juegan negras'}
            {pista.length ? ' — la flecha azul te muestra la jugada.' : ''}
          </span>
        )}
        {estado === 'bien' && <span style={{ color: 'var(--bien)', fontWeight: 600 }}>✓ ¡Bien! Seguí…</span>}
        {estado === 'mal' && <span style={{ color: 'var(--mal)', fontWeight: 600 }}>✗ No es esa.{p.reintentos ? ' Probá otra vez.' : ''}</span>}
      </div>
    </div>
  );
}
