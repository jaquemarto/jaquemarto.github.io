// Análisis con Stockfish: evaluación en vivo, mejores líneas, revisión completa de la partida
// (marca ?!, ? y ??), gráfico de ventaja y "Aprender de tus errores".
// Se abre con ?partida=N (una partida guardada), ?fen=... o pegando un PGN/FEN.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { flechas } from '../chess/Board';
import ListaJugadas, { type MarcaJugada } from '../components/ListaJugadas';
import { FEN_INICIAL, colorDeFen, figurita, jugar, opuesto, pvASan, textoJugadas, uciASan, type Color } from '../chess/util';
import { chancesGanar, motor, motorDeAnalisis, textoEval, type LineaMotor } from '../chess/engine';
import { leerProgreso } from '../store/progreso';
import { parametros } from '../router';
import { useNombreApertura } from '../data/nombres';
import { sonar } from '../chess/sonido';
import Icono from '../components/Icono';

interface Revision {
  hecho: number; // posiciones analizadas
  wc: number[]; // chances de ganar (−1 a 1, blancas) por posición
  ev: { cp?: number; mate?: number }[];
  mejor: string[]; // mejor jugada UCI por posición
}

const NOMBRE_MARCA: Record<string, string> = { '??': 'Error grave', '?': 'Error', '?!': 'Imprecisión' };

function cargarInicial(): { fen: string; sans: string[]; color?: Color; titulo: string } {
  const q = parametros();
  const n = q.get('partida');
  if (n !== null) {
    const g = leerProgreso().partidas[+n];
    if (g)
      return {
        fen: g.fenInicial ?? FEN_INICIAL,
        sans: g.pgn.split(' ').filter(Boolean),
        color: g.modo === 'dos' ? undefined : g.color,
        titulo: g.nombres ? `${g.nombres.white} vs ${g.nombres.black}` : 'Tu partida',
      };
  }
  const fen = q.get('fen');
  if (fen) return { fen, sans: [], titulo: 'Posición' };
  return { fen: FEN_INICIAL, sans: [], titulo: 'Tablero de análisis' };
}

/** Evaluación de una posición terminada (mate o ahogado) sin preguntarle al motor. */
function evalFinal(fen: string): { cp?: number; mate?: number } | null {
  const c = new Chess(fen);
  if (c.isCheckmate()) return { mate: c.turn() === 'w' ? -0.5 : 0.5 };
  if (c.isDraw() || c.isStalemate()) return { cp: 0 };
  return null;
}

export default function Analisis() {
  const inicio = useMemo(cargarInicial, []);
  const [fenInicial, setFenInicial] = useState(inicio.fen);
  const [sans, setSans] = useState<string[]>(inicio.sans);
  const [colorAlumno] = useState<Color | undefined>(inicio.color);
  const [idx, setIdx] = useState(inicio.sans.length ? 0 : 0);
  const [orientacion, setOrientacion] = useState<Color>(inicio.color ?? 'white');
  const [lineas, setLineas] = useState<LineaMotor[]>([]);
  const [enVivo, setEnVivo] = useState(true);
  const [rev, setRev] = useState<Revision | null>(null);
  const [revisando, setRevisando] = useState(false);
  const [entrada, setEntrada] = useState('');
  const [errorEntrada, setErrorEntrada] = useState('');
  const [practica, setPractica] = useState<{ i: number; estado: 'pensando' | 'bien' | 'mal' | 'revisando'; texto?: string } | null>(null);
  const [revBoard, setRevBoard] = useState(0);
  const cancelar = useRef(0);

  // Todas las posiciones de la línea principal.
  const fens = useMemo(() => {
    const c = new Chess(fenInicial);
    const lista = [c.fen()];
    for (const s of sans) {
      if (!jugar(c, s)) break;
      lista.push(c.fen());
    }
    return lista;
  }, [fenInicial, sans]);
  const fen = fens[Math.min(idx, fens.length - 1)];
  const empiezanNegras = colorDeFen(fenInicial) === 'black';
  const apertura = useNombreApertura(sans.slice(0, idx), fenInicial);

  // Análisis en vivo de la posición actual.
  useEffect(() => {
    setLineas([]);
    if (!enVivo || practica) return;
    const fin = evalFinal(fen);
    if (fin) return;
    const yo = ++cancelar.current;
    const m = motorDeAnalisis();
    m.detener();
    const t = setTimeout(() => {
      m.analizar(fen, {
        profundidad: 20,
        multipv: 3,
        alActualizar: (l) => {
          if (cancelar.current === yo) setLineas(l);
        },
      });
    }, 60);
    return () => {
      clearTimeout(t);
      m.detener();
    };
  }, [fen, enVivo, practica]);

  // Flechas del teclado.
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') setIdx((i) => Math.min(i + 1, fens.length - 1));
      if (e.key === 'ArrowLeft') setIdx((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [fens.length]);

  // Si viene de una partida, revisarla automáticamente.
  useEffect(() => {
    if (inicio.sans.length) revisar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function revisar() {
    setRevisando(true);
    const lista = fens.slice();
    const r: Revision = { hecho: 0, wc: [], ev: [], mejor: [] };
    const m = motor();
    for (let i = 0; i < lista.length; i++) {
      const fin = evalFinal(lista[i]);
      if (fin) {
        r.ev[i] = fin;
        r.mejor[i] = '';
      } else {
        const res = await m.analizar(lista[i], { profundidad: 13 });
        r.ev[i] = res.lineas[0] ?? { cp: 0 };
        r.mejor[i] = res.mejor;
      }
      r.wc[i] = chancesGanar(r.ev[i]);
      r.hecho = i + 1;
      setRev({ ...r, wc: [...r.wc], ev: [...r.ev], mejor: [...r.mejor] });
    }
    setRevisando(false);
  }

  // Marcas ?!, ?, ?? según cuánto bajaron las chances del que movió.
  const marcas: MarcaJugada[] = useMemo(() => {
    if (!rev) return [];
    return sans.map((_, i) => {
      if (i + 1 >= rev.hecho) return undefined;
      const mueve = colorDeFen(fens[i]);
      const perdida = (rev.wc[i] - rev.wc[i + 1]) * (mueve === 'white' ? 1 : -1);
      if (perdida >= 0.3) return '??';
      if (perdida >= 0.2) return '?';
      if (perdida >= 0.1) return '?!';
      return undefined;
    });
  }, [rev, sans, fens]);

  const errores = marcas
    .map((m, i) => ({ m, i }))
    .filter((x) => x.m && x.m !== '?!' && (!colorAlumno || colorDeFen(fens[x.i]) === colorAlumno) && rev?.mejor[x.i]);

  function alMover(desde: string, hasta: string, corona?: string) {
    const c = new Chess(fen);
    const m = jugar(c, { from: desde, to: hasta, promotion: corona ?? 'q' });
    if (!m) return;
    if (practica) {
      revisarIntento(m.lan, c.fen());
      return;
    }
    if (sans[idx] === m.san) {
      setIdx(idx + 1);
      return;
    }
    // Variante nueva: reemplaza lo que seguía.
    setSans([...sans.slice(0, idx), m.san]);
    setIdx(idx + 1);
    if (rev) setRev({ ...rev, hecho: Math.min(rev.hecho, idx + 1) });
  }

  async function revisarIntento(uci: string, fenDespues: string) {
    if (!practica || !rev) return;
    const i = practica.i;
    if (uci === rev.mejor[i]) {
      sonar('bien');
      setPractica({ i, estado: 'bien', texto: '¡Exacto! Esa era la mejor jugada.' });
      return;
    }
    setPractica({ i, estado: 'revisando' });
    const fin = evalFinal(fenDespues);
    const ev = fin ?? (await motor().analizar(fenDespues, { profundidad: 13 })).lineas[0];
    const mueve = colorDeFen(fens[i]);
    const perdida = (rev.wc[i] - chancesGanar(ev)) * (mueve === 'white' ? 1 : -1);
    if (perdida < 0.06) {
      sonar('bien');
      setPractica({ i, estado: 'bien', texto: `¡Muy bien! ${figurita(uciASan(fens[i], uci))} también es buena.` });
    } else {
      sonar('mal');
      setPractica({ i, estado: 'mal', texto: `${figurita(uciASan(fens[i], uci))} no alcanza (${textoEval(ev)}). Probá otra.` });
      setRevBoard((r) => r + 1);
    }
  }

  function cargar() {
    const t = entrada.trim();
    setErrorEntrada('');
    if (!t) return;
    try {
      if (/^([rnbqkpRNBQKP1-8]+\/){7}[rnbqkpRNBQKP1-8]+\s+[wb]/.test(t)) {
        new Chess(t);
        nuevaPartida(t, []);
      } else {
        const c = new Chess();
        c.loadPgn(t);
        const h = c.history({ verbose: true });
        nuevaPartida(h[0]?.before ?? c.fen(), h.map((m) => m.san));
      }
      setEntrada('');
    } catch (e) {
      setErrorEntrada('No pude leer eso. Pegá un PGN (las jugadas) o un FEN.');
    }
  }

  function nuevaPartida(f: string, s: string[]) {
    setFenInicial(f);
    setSans(s);
    setIdx(0);
    setRev(null);
    setPractica(null);
  }

  const actual = rev && idx < rev.hecho ? rev.ev[idx] : lineas[0];
  const wcActual = chancesGanar(actual);
  const ultima: Key[] | undefined = (() => {
    if (idx === 0) return undefined;
    const c = new Chess(fens[idx - 1]);
    const m = jugar(c, sans[idx - 1]);
    return m ? [m.from as Key, m.to as Key] : undefined;
  })();

  const formas: string[] = [];
  if (!practica && lineas[0]?.pv[0]) {
    formas.push('B' + lineas[0].pv[0].slice(0, 4));
    if (lineas[1]?.pv[0]) formas.push('P' + lineas[1].pv[0].slice(0, 4));
  }
  if (practica?.estado === 'bien' && rev) formas.push('G' + rev.mejor[practica.i].slice(0, 4));
  if (!practica && idx > 0 && marcas[idx - 1] && rev?.mejor[idx - 1]) formas.push('G' + rev.mejor[idx - 1].slice(0, 4));

  // Gráfico de ventaja.
  const grafico = rev && rev.hecho > 1 && (
    <svg
      className="grafico-eval"
      viewBox={`0 0 ${Math.max(fens.length - 1, 1)} 2`}
      preserveAspectRatio="none"
      onClick={(e) => {
        const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
        setIdx(Math.round(((e.clientX - r.left) / r.width) * (fens.length - 1)));
      }}
    >
      <polygon
        fill="#f2f2f2"
        points={`0,2 ${rev.wc
          .slice(0, rev.hecho)
          .map((w, i) => `${i},${1 - w}`)
          .join(' ')} ${rev.hecho - 1},2`}
      />
      <line x1="0" y1="1" x2={fens.length} y2="1" stroke="#999" strokeWidth="0.01" vectorEffect="non-scaling-stroke" />
      <line x1={idx} y1="0" x2={idx} y2="2" stroke="var(--acento)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {marcas.map((m, i) =>
        m === '??' || m === '?' ? (
          <circle key={i} cx={i + 1} cy={1 - rev.wc[i + 1]} r="0.06" fill={m === '??' ? '#d33' : '#e8892b'} />
        ) : null,
      )}
    </svg>
  );

  const revisada = !!rev && rev.hecho >= fens.length;
  const cuenta = (m: string) => marcas.filter((x) => x === m).length;
  return (
    <div>
      <header className="cabecera-zona">
        <div>
          <h1>{inicio.titulo === 'Tu partida' ? 'Análisis de tu partida' : inicio.titulo.includes(' vs ') ? inicio.titulo : 'Análisis'}</h1>
          <p>{apertura ? `${apertura.eco} · ${apertura.nombre}` : 'Mové las piezas, revisá una partida o cargá una posición.'}</p>
        </div>
      </header>
      <div className="zona">
        <div className="zona-tablero">
          <div className="fila" style={{ gap: 8, alignItems: 'stretch', flexWrap: 'nowrap' }}>
            <div className="eval-vertical" title={textoEval(actual)}>
              <div style={{ height: `${50 - wcActual * 50}%` }} />
              <span>{textoEval(actual)}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Tablero
                fen={fen}
                orientacion={orientacion}
                mueve={practica?.estado === 'bien' ? undefined : colorDeFen(fen)}
                ultima={ultima}
                formas={flechas(formas)}
                alMover={alMover}
                rev={revBoard}
              />
            </div>
          </div>
          {grafico}
          <div className="barra-tablero">
            <div className="fila" style={{ gap: 4 }}>
              <button className="boton-icono" onClick={() => setIdx(0)} aria-label="Al principio" title="Al principio">
                <Icono nombre="izquierda" tam={16} />
                <Icono nombre="izquierda" tam={16} />
              </button>
              <button className="boton-icono" onClick={() => setIdx(Math.max(0, idx - 1))} aria-label="Jugada anterior" title="Jugada anterior (←)">
                <Icono nombre="izquierda" tam={17} />
              </button>
              <button className="boton-icono" onClick={() => setIdx(Math.min(fens.length - 1, idx + 1))} aria-label="Jugada siguiente" title="Jugada siguiente (→)">
                <Icono nombre="derecha" tam={17} />
              </button>
              <button className="boton-icono" onClick={() => setIdx(fens.length - 1)} aria-label="Al final" title="Al final">
                <Icono nombre="derecha" tam={16} />
                <Icono nombre="derecha" tam={16} />
              </button>
              <button className="boton-icono" onClick={() => setOrientacion(opuesto(orientacion))} aria-label="Girar el tablero" title="Girar el tablero">
                <Icono nombre="girar" tam={16} />
              </button>
            </div>
            <label className="interruptor">
              <input type="checkbox" checked={enVivo} onChange={(e) => setEnVivo(e.target.checked)} />
              <span aria-hidden="true" />
              Motor
            </label>
          </div>
        </div>
        <div className="panel">
          {practica ? (
            <div className={`tarjeta tarea-puzzle ${practica.estado === 'bien' ? 'bien' : practica.estado === 'mal' ? 'mal' : ''}`}>
              <div className="suave chico">Aprender de tus errores</div>
              <h2 style={{ marginTop: 4 }}>
                {practica.estado === 'bien' ? '¡Bien!' : practica.estado === 'mal' ? 'No era esa' : practica.estado === 'revisando' ? 'Mirando tu jugada…' : 'Encontrá una jugada mejor'}
              </h2>
              <p className="suave">
                {practica.estado === 'pensando' && (
                  <>
                    En la partida jugaste <b>{figurita(sans[practica.i])}</b> ({NOMBRE_MARCA[marcas[practica.i] ?? '?']}).
                  </>
                )}
                {(practica.estado === 'bien' || practica.estado === 'mal') && practica.texto}
              </p>
              <div className="acciones-tarea">
                {(practica.estado === 'bien' || practica.estado === 'mal') &&
                  (() => {
                    const k = errores.findIndex((x) => x.i === practica.i);
                    const sig = errores[k + 1];
                    return sig ? (
                      <button className="boton primario" onClick={() => practicar(sig.i)}>
                        Siguiente error <Icono nombre="flecha" tam={16} />
                      </button>
                    ) : null;
                  })()}
                {practica.estado === 'mal' && (
                  <button className="boton" onClick={() => setPractica({ ...practica, estado: 'bien', texto: `La mejor era ${figurita(uciASan(fens[practica.i], rev!.mejor[practica.i]))}.` })}>
                    Ver la mejor
                  </button>
                )}
                <button className="enlace" onClick={() => setPractica(null)} style={{ alignSelf: 'center' }}>
                  Salir
                </button>
              </div>
            </div>
          ) : sans.length > 0 ? (
            <div className="tarjeta tarea-puzzle">
              {revisada ? (
                <>
                  <div className="suave chico">Partida revisada</div>
                  <div className="resumen-errores">
                    <span className="mal">
                      <b>{cuenta('??')}</b> errores graves
                    </span>
                    <span className="aviso">
                      <b>{cuenta('?')}</b> errores
                    </span>
                    <span>
                      <b>{cuenta('?!')}</b> imprecisiones
                    </span>
                  </div>
                  {errores.length > 0 && (
                    <div className="acciones-tarea">
                      <button className="boton primario" onClick={() => practicar(errores[0].i)}>
                        Aprender de tus errores ({errores.length}) <Icono nombre="flecha" tam={16} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h2>Revisá la partida</h2>
                  <p className="suave">El motor mira cada jugada y te marca dónde te equivocaste y qué era mejor.</p>
                  <div className="acciones-tarea">
                    <button className="boton primario" onClick={revisar} disabled={revisando}>
                      {revisando ? `Revisando… ${rev?.hecho ?? 0}/${fens.length}` : 'Revisar partida'}
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : null}

          {!practica && idx > 0 && marcas[idx - 1] && rev && (
            <div className="aviso-caja aviso chico" style={{ margin: 0 }}>
              <b>
                {figurita(sans[idx - 1])}
                {marcas[idx - 1]}
              </b>{' '}
              {NOMBRE_MARCA[marcas[idx - 1]!]}. La mejor era <b>{figurita(uciASan(fens[idx - 1], rev.mejor[idx - 1]))}</b> (flecha verde).
            </div>
          )}

          {!practica && enVivo && (
            <div className="tarjeta lineas-motor">
              <div className="fila" style={{ justifyContent: 'space-between' }}>
                <h3 className="titulo-config" style={{ margin: 0 }}>Motor</h3>
                {lineas[0] && <span className="suave chico">profundidad {lineas[0].profundidad}</span>}
              </div>
              {evalFinal(fen) ? (
                <span className="suave chico">Partida terminada en esta posición.</span>
              ) : lineas.length ? (
                lineas.map((l) => (
                  <div key={l.multipv} className="linea-motor">
                    <b>{textoEval(l)}</b> {textoJugadas(pvASan(fen, l.pv, 10), fen)}
                  </div>
                ))
              ) : (
                <span className="suave chico">Pensando…</span>
              )}
            </div>
          )}

          {sans.length > 0 && <ListaJugadas sans={sans} actual={idx - 1} alElegir={(i) => setIdx(i + 1)} marcas={marcas} empiezanNegras={empiezanNegras} />}

          <div className="fila" style={{ gap: 16, padding: '0 4px' }}>
            <a className="enlace" href={`#/jugar?fen=${encodeURIComponent(fen)}&color=${colorDeFen(fen)}`}>
              Jugar desde acá
            </a>
            <button className="enlace" onClick={() => navigator.clipboard?.writeText(fen)}>
              Copiar FEN
            </button>
            {sans.length > 0 && (
              <button className="enlace" onClick={() => navigator.clipboard?.writeText(textoJugadas(sans, fenInicial))}>
                Copiar jugadas
              </button>
            )}
          </div>

          <details className="tarjeta bloque-config mas-opciones" open={sans.length === 0 && !practica}>
            <summary>
              <span>Cargar otra partida o posición</span>
              <small>PGN o FEN</small>
              <Icono nombre="derecha" tam={16} />
            </summary>
            <div className="opciones-extra">
              <textarea value={entrada} onChange={(e) => setEntrada(e.target.value)} placeholder="1.e4 e5 2.Nf3 Nc6 …  o un FEN" />
              {errorEntrada && <div className="aviso-caja mal chico">{errorEntrada}</div>}
              <div className="fila">
                <button className="boton primario chico" onClick={cargar}>
                  Cargar
                </button>
                <button className="boton chico" onClick={() => nuevaPartida(FEN_INICIAL, [])}>
                  Tablero inicial
                </button>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );

  function practicar(i: number) {
    setIdx(i);
    setPractica({ i, estado: 'pensando' });
    setRevBoard((r) => r + 1);
  }
}
