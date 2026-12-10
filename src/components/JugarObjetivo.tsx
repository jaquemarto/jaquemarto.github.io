// Jugar una posición contra Stockfish hasta cumplir un objetivo (dar mate, coronar,
// hacer tablas o ganar). Se usa en las lecciones y en la sección de Finales.
import { useEffect, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { flechas } from '../chess/Board';
import { colorDeFen, jugar, material, opuesto, turno, uciAObjeto, type Color } from '../chess/util';
import { NIVELES, jugadaBot, jugadaQuePresiona } from '../chess/bot';
import { motor, valorCp } from '../chess/engine';
import { sonar } from '../chess/sonido';
import Icono from './Icono';

export interface PropsObjetivo {
  fen: string;
  objetivo: 'mate' | 'coronar' | 'tablas' | 'ganar';
  jugadas?: number;
  nivel?: number;
  orientacion?: Color;
  alTerminar: (ok: boolean) => void;
}

export const TEXTO_OBJETIVO: Record<PropsObjetivo['objetivo'], string> = {
  mate: 'Objetivo: dar jaque mate',
  coronar: 'Objetivo: coronar un peón (sin que te lo coman)',
  tablas: 'Objetivo: conseguir tablas (no perder)',
  ganar: 'Objetivo: ganar (mate o ventaja decisiva)',
};

export default function JugarObjetivo(p: PropsObjetivo) {
  const alumno: Color = colorDeFen(p.fen);
  const chess = useRef(new Chess(p.fen));
  const [fen, setFen] = useState(p.fen);
  const [ultima, setUltima] = useState<Key[] | undefined>();
  const [pensando, setPensando] = useState(false);
  const [estado, setEstado] = useState<'jugando' | 'bien' | 'mal'>('jugando');
  const [mensaje, setMensaje] = useState('');
  const [pista, setPista] = useState<string[]>([]);
  const [propias, setPropias] = useState(0);
  const id = useRef(0);
  const nivel = NIVELES.find((n) => n.n === (p.nivel ?? 12)) ?? NIVELES[NIVELES.length - 1];

  useEffect(() => {
    motor().nuevaPartida();
    return () => {
      id.current++;
    };
  }, []);

  function reiniciar() {
    id.current++;
    chess.current = new Chess(p.fen);
    setFen(p.fen);
    setUltima(undefined);
    setEstado('jugando');
    setMensaje('');
    setPista([]);
    setPropias(0);
    setPensando(false);
  }

  function fin(ok: boolean, texto: string) {
    setEstado(ok ? 'bien' : 'mal');
    setMensaje(texto);
    sonar(ok ? 'fin' : 'mal');
    p.alTerminar(ok);
  }

  /** Revisa si se cumplió (o se perdió) el objetivo. Devuelve true si terminó. */
  async function revisar(movAlumno: boolean, coronoRecien: boolean, nPropias: number): Promise<boolean> {
    const c = chess.current;
    if (c.isCheckmate()) {
      const ganador = opuesto(turno(c));
      if (ganador === alumno) {
        if (p.objetivo === 'tablas') fin(true, '¡Hasta ganaste! Objetivo cumplido.');
        else fin(true, '¡Jaque mate! Objetivo cumplido.');
      } else fin(false, 'Te dieron mate. Probá de nuevo.');
      return true;
    }
    if (c.isDraw() || c.isGameOver()) {
      if (p.objetivo === 'tablas') fin(true, '¡Tablas! Lo lograste.');
      else fin(false, c.isStalemate() ? 'Rey ahogado: son tablas. Cuidado con dejar al rey sin jugadas.' : 'La partida terminó en tablas. Probá de nuevo.');
      return true;
    }
    if (p.objetivo === 'mate' && p.jugadas && nPropias >= p.jugadas && movAlumno) {
      fin(false, `Pasaron ${p.jugadas} jugadas sin mate. Probá con un plan más directo.`);
      return true;
    }
    if (p.objetivo === 'coronar' && !movAlumno && coronoRecien) {
      // El bot ya respondió: ¿sigue viva la pieza coronada?
      const m = material(c);
      const mio = alumno === 'white' ? m.w : m.b;
      const suyo = alumno === 'white' ? m.b : m.w;
      if (mio - suyo >= 5) {
        fin(true, '¡Coronaste! Objetivo cumplido.');
        return true;
      }
    }
    if (p.objetivo === 'ganar' && !movAlumno) {
      const m = material(c);
      const ventaja = alumno === 'white' ? m.w - m.b : m.b - m.w;
      if (ventaja >= 5) {
        const r = await motor().analizar(c.fen(), { profundidad: 12 });
        const v = valorCp(r.lineas[0]) * (alumno === 'white' ? 1 : -1);
        if (v >= 600) {
          fin(true, 'Ventaja decisiva: la partida está ganada. ¡Objetivo cumplido!');
          return true;
        }
      }
    }
    if (p.objetivo === 'tablas' && movAlumno && nPropias >= (p.jugadas ?? 20)) {
      const r = await motor().analizar(c.fen(), { profundidad: 16 });
      const v = valorCp(r.lineas[0]) * (alumno === 'white' ? 1 : -1);
      if (v > -250) fin(true, `Aguantaste ${nPropias} jugadas y la posición sigue en tablas. ¡Bien defendido!`);
      else fin(false, 'Aguantaste, pero la posición quedó perdida. Revisá la técnica y probá de nuevo.');
      return true;
    }
    return false;
  }

  async function alMover(desde: string, hasta: string, corona?: string) {
    if (estado !== 'jugando' || pensando) return;
    const m = jugar(chess.current, { from: desde, to: hasta, promotion: corona ?? 'q' });
    if (!m) {
      setFen(chess.current.fen());
      return;
    }
    setPista([]);
    const n = propias + 1;
    setPropias(n);
    setFen(chess.current.fen());
    setUltima([m.from as Key, m.to as Key]);
    const corono = !!m.promotion;
    if (await revisar(true, corono, n)) return;
    const mio = id.current;
    setPensando(true);
    // En los ejercicios de tablas el rival intenta ganar de verdad (si no, solo mueve piezas de un lado al otro).
    const uci = p.objetivo === 'tablas' ? await jugadaQuePresiona(chess.current.fen(), nivel) : await jugadaBot(chess.current.fen(), nivel);
    if (mio !== id.current) return;
    const r = jugar(chess.current, uciAObjeto(uci));
    setPensando(false);
    if (r) {
      setFen(chess.current.fen());
      setUltima([r.from as Key, r.to as Key]);
    }
    await revisar(false, corono, n);
  }

  async function pedirPista() {
    const f = chess.current.fen();
    const r = await motor().analizar(f, { profundidad: 16 });
    if (f === chess.current.fen()) setPista(['B' + r.mejor.slice(0, 4)]);
  }

  return (
    <div>
      <Tablero
        fen={fen}
        ultima={ultima}
        orientacion={p.orientacion ?? alumno}
        mueve={estado === 'jugando' && !pensando ? alumno : undefined}
        premover={estado === 'jugando' ? alumno : undefined}
        formas={flechas(pista)}
        alMover={alMover}
      />
      <div className="fila" style={{ marginTop: 8, justifyContent: 'space-between' }}>
        <span className="chico">
          {estado === 'jugando' ? (pensando ? 'Stockfish piensa…' : `${TEXTO_OBJETIVO[p.objetivo]} · jugadas: ${propias}${p.jugadas ? ` / ${p.jugadas}` : ''}`) : ''}
          {estado !== 'jugando' && <b style={{ color: estado === 'bien' ? 'var(--bien)' : 'var(--mal)' }}>{mensaje}</b>}
        </span>
        <span className="fila" style={{ gap: 6 }}>
          {estado === 'jugando' && (
            <button className="boton chico" onClick={pedirPista} disabled={pensando}>
              <Icono nombre="pista" tam={15} /> Pista
            </button>
          )}
          <button className="boton chico" onClick={reiniciar}>
            <Icono nombre="repaso" tam={15} /> Reiniciar
          </button>
        </span>
      </div>
    </div>
  );
}
