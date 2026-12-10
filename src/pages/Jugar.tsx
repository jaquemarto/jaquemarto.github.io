// Jugar contra el bot (Stockfish con niveles), con pistas, deshacer, reloj opcional y
// paso directo al análisis de la partida.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { flechas } from '../chess/Board';
import ListaJugadas from '../components/ListaJugadas';
import { FEN_INICIAL, jugar, opuesto, turno, uciAObjeto, type Color } from '../chess/util';
import { NIVELES, jugadaBot } from '../chess/bot';
import { motor } from '../chess/engine';
import { PRESETS, PanelAyudas, SelectorAyudas, useAyudas, type ConfigAyudas } from '../components/Ayudas';
import { perdidaDeJugada } from '../chess/pistas';
import { figurita } from '../chess/util';
import { cambiarProgreso, sumarHoy, type PartidaGuardada } from '../store/progreso';
import { parametros, ir } from '../router';
import { useNombreApertura } from '../data/nombres';
import { buscarCurso } from '../content/aperturas';
import { RETOS } from '../content/aperturas/retos';
import Texto from '../components/Texto';
import { sonar } from '../chess/sonido';
import Icono from '../components/Icono';

const RITMOS = [
  { id: 'sin', nombre: 'Sin reloj', min: 0, inc: 0 },
  { id: '10+0', nombre: '10 min', min: 10, inc: 0 },
  { id: '15+10', nombre: '15 + 10', min: 15, inc: 10 },
  { id: '30+0', nombre: '30 min', min: 30, inc: 0 },
  { id: '5+3', nombre: '5 + 3', min: 5, inc: 3 },
];

const CLAVE_CONFIG = 'escuela-ajedrez.jugar';

function leerConfig() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CONFIG) ?? '{}');
  } catch {
    return {};
  }
}

function formatoReloj(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function Jugar() {
  const q = parametros();
  const guardada = leerConfig();
  const cursoReto = buscarCurso(q.get('reto') ?? '');
  const reto = cursoReto && RETOS[cursoReto.id];
  const fenInicial = q.get('fen') ?? FEN_INICIAL;
  const [nivel, setNivel] = useState<number>(+(q.get('nivel') ?? guardada.nivel ?? 3));
  const [eleccionColor, setEleccionColor] = useState<'white' | 'black' | 'azar'>((q.get('color') as Color) ?? guardada.color ?? 'white');
  const [ritmo, setRitmo] = useState<string>(guardada.ritmo ?? 'sin');
  const [cfgAyudas, setCfgAyudas] = useState<ConfigAyudas>(guardada.ayudas ?? PRESETS[3].config);
  const [alerta, setAlerta] = useState<string | null>(null);
  const [revisando, setRevisando] = useState(false);
  const [fase, setFase] = useState<'config' | 'jugando' | 'fin'>(q.get('fen') ? 'jugando' : 'config');
  const [color, setColor] = useState<Color>(() => (q.get('color') as Color) ?? (fenInicial.split(' ')[1] === 'b' ? 'black' : 'white'));

  const chess = useRef(new Chess(fenInicial));
  const [fen, setFen] = useState(fenInicial);
  const [sans, setSans] = useState<string[]>([]);
  const [ultima, setUltima] = useState<Key[] | undefined>();
  const [mirando, setMirando] = useState<number | null>(null);
  const [pensando, setPensando] = useState(false);
  const [resultado, setResultado] = useState<{ texto: string; tipo: PartidaGuardada['resultado'] } | null>(null);
  const [indicePartida, setIndicePartida] = useState<number | null>(null);
  const [orientacion, setOrientacion] = useState<Color>(color);
  const partidaId = useRef(0);
  const [reloj, setReloj] = useState<{ white: number; black: number } | null>(null);
  const relojRef = useRef(reloj);
  relojRef.current = reloj;
  const apertura = useNombreApertura(sans, fenInicial);

  const nivelInfo = NIVELES.find((n) => n.n === nivel) ?? NIVELES[2];
  const ayudas = useAyudas(fen, color, fase === 'jugando' && !pensando && !alerta && turno(chess.current) === color, cfgAyudas);

  function actualizar() {
    const c = chess.current;
    setFen(c.fen());
    setSans(c.history());
    const h = c.history({ verbose: true });
    const u = h[h.length - 1];
    setUltima(u ? [u.from as Key, u.to as Key] : undefined);
    setMirando(null);
  }

  function terminar(tipo: PartidaGuardada['resultado'], texto: string) {
    setResultado({ texto, tipo });
    setFase('fin');
    sonar(tipo === 'gane' ? 'fin' : 'mal');
    const partida: PartidaGuardada = {
      fecha: new Date().toISOString(),
      nivel,
      color,
      resultado: tipo,
      pgn: chess.current.history().join(' '),
      fenInicial: fenInicial !== FEN_INICIAL ? fenInicial : undefined,
    };
    // Una partida sin jugadas (abandonada al empezar) no se guarda en el historial.
    if (!chess.current.history().length) return;
    cambiarProgreso((p) => {
      p.partidas.unshift(partida);
      p.partidas = p.partidas.slice(0, 60);
    });
    setIndicePartida(0);
    if (chess.current.history().length >= 10) sumarHoy('partidas');
  }

  function revisarFin(): boolean {
    const c = chess.current;
    if (!c.isGameOver()) return false;
    if (c.isCheckmate()) {
      const ganador = opuesto(turno(c));
      terminar(ganador === color ? 'gane' : 'perdi', ganador === color ? '¡Jaque mate! Ganaste.' : 'Jaque mate. Perdiste esta vez.');
    } else if (c.isStalemate()) terminar('tablas', 'Tablas por rey ahogado.');
    else if (c.isThreefoldRepetition()) terminar('tablas', 'Tablas por triple repetición.');
    else if (c.isInsufficientMaterial()) terminar('tablas', 'Tablas: no queda material para dar mate.');
    else terminar('tablas', 'Tablas (regla de las 50 jugadas).');
    return true;
  }

  async function turnoBot() {
    const id = partidaId.current;
    setPensando(true);
    const inicio = Date.now();
    const uci = await jugadaBot(chess.current.fen(), nivelInfo);
    // Pausa mínima para que se vea "pensar" (y no sea instantáneo).
    const espera = Math.max(0, 350 - (Date.now() - inicio));
    await new Promise((r) => setTimeout(r, espera));
    if (id !== partidaId.current) return;
    const colorBot = opuesto(color);
    jugar(chess.current, uciAObjeto(uci));
    const r = relojRef.current;
    const rt = RITMOS.find((x) => x.id === ritmo)!;
    if (r && rt.inc) setReloj({ ...r, [colorBot]: r[colorBot] + rt.inc * 1000 });
    setPensando(false);
    actualizar();
    revisarFin();
  }

  function empezar() {
    const c = eleccionColor === 'azar' ? (Math.random() < 0.5 ? 'white' : 'black') : eleccionColor;
    localStorage.setItem(CLAVE_CONFIG, JSON.stringify({ nivel, color: eleccionColor, ritmo, ayudas: cfgAyudas }));
    partidaId.current++;
    chess.current = new Chess(fenInicial);
    setColor(c);
    setOrientacion(c);
    setResultado(null);
    ayudas.reiniciar();
    setAlerta(null);
    setIndicePartida(null);
    const rt = RITMOS.find((x) => x.id === ritmo)!;
    setReloj(rt.min ? { white: rt.min * 60000, black: rt.min * 60000 } : null);
    motor().nuevaPartida();
    actualizar();
    setFase('jugando');
  }

  // Si se entra con una posición (?fen=...), arrancar directo.
  useEffect(() => {
    if (fase === 'jugando' && sans.length === 0 && turno(chess.current) !== color) turnoBot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase, color]);

  // Reloj
  useEffect(() => {
    if (fase !== 'jugando' || !reloj) return;
    const t = setInterval(() => {
      const r = relojRef.current;
      if (!r) return;
      const lado = turno(chess.current);
      const nuevo = { ...r, [lado]: r[lado] - 100 };
      setReloj(nuevo);
      if (nuevo[lado] <= 0) {
        partidaId.current++;
        setPensando(false);
        terminar(lado === color ? 'perdi' : 'gane', lado === color ? 'Se te terminó el tiempo.' : 'Al bot se le terminó el tiempo. ¡Ganaste!');
      }
    }, 100);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase, reloj === null]);

  async function alMover(desde: string, hasta: string, corona?: string) {
    if (fase !== 'jugando' || pensando || mirando !== null || alerta || revisando) return;
    const fenAntes = chess.current.fen();
    const m = jugar(chess.current, { from: desde, to: hasta, promotion: corona ?? 'q' });
    if (!m) {
      actualizar();
      return;
    }
    const r = relojRef.current;
    const rt = RITMOS.find((x) => x.id === ritmo)!;
    if (r && rt.inc) setReloj({ ...r, [color]: r[color] + rt.inc * 1000 });
    actualizar();
    // Aviso de error grave: antes de que el bot responda.
    if (cfgAyudas.alerta && !chess.current.isGameOver()) {
      const id = partidaId.current;
      setRevisando(true);
      const res = await perdidaDeJugada(fenAntes, chess.current.fen());
      setRevisando(false);
      if (id !== partidaId.current) return;
      if (res.perdida >= 0.25) {
        sonar('mal');
        setAlerta(`${figurita(m.san)} parece un error grave. ${res.explicacion}`);
        return;
      }
    }
    if (!revisarFin()) turnoBot();
  }

  function pensarDeNuevo() {
    chess.current.undo();
    setAlerta(null);
    actualizar();
  }

  function jugarIgual() {
    setAlerta(null);
    if (!revisarFin()) turnoBot();
  }

  function deshacer() {
    if (pensando || !ayudas.puedeDeshacer) return;
    const c = chess.current;
    if (!c.history().length) return;
    ayudas.usarDeshacer();
    setAlerta(null);
    c.undo();
    if (turno(c) !== color && c.history().length) c.undo();
    if (turno(c) !== color) {
      actualizar();
      turnoBot();
      return;
    }
    actualizar();
  }

  function rendirse() {
    partidaId.current++;
    setAlerta(null);
    setPensando(false);
    terminar('perdi', 'Abandonaste la partida.');
  }

  function analizar() {
    ir(`analisis?partida=${indicePartida ?? 0}`);
  }

  // Posición que se muestra (puede ser una jugada anterior si se hace clic en la lista).
  const vista = useMemo(() => {
    if (mirando === null) return { fen, ultima };
    const c = new Chess(fenInicial);
    let u: Key[] | undefined;
    for (let i = 0; i <= mirando; i++) {
      const m = jugar(c, sans[i]);
      if (m) u = [m.from as Key, m.to as Key];
    }
    return { fen: c.fen(), ultima: u };
  }, [mirando, fen, ultima, sans, fenInicial]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setMirando((m) => Math.max(-1, (m ?? sans.length - 1) - 1));
      if (e.key === 'ArrowRight') setMirando((m) => (m === null || m + 1 >= sans.length - 1 ? null : m + 1));
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [sans.length]);

  if (fase === 'config') {
    const info = NIVELES.find((x) => x.n === nivel) ?? NIVELES[0];
    const ritmoActual = RITMOS.find((r) => r.id === ritmo)?.nombre ?? '';
    const ayudasActual = PRESETS.find((x) => JSON.stringify(x.config) === JSON.stringify(cfgAyudas))?.nombre ?? 'A medida';
    const ultimo = NIVELES[NIVELES.length - 1].n;
    return (
      <div className="pagina-flujo jugar-config">
        <header className="cabecera-flujo">
          <h1>Jugar contra la computadora</h1>
          <p>Elegí un rival que te gane más o menos la mitad de las veces. Si le ganás 3 seguidas, subí un nivel.</p>
        </header>

        <section className="tarjeta bloque-config">
          <h2 className="titulo-config">Tu rival</h2>
          <div className="rival">
            <button className="rival-cambiar" onClick={() => setNivel(Math.max(1, nivel - 1))} disabled={nivel <= 1} aria-label="Rival más fácil">
              <Icono nombre="izquierda" tam={20} />
            </button>
            <div className="rival-centro" aria-live="polite">
              <span className="rival-numero">Nivel {nivel} de {ultimo}</span>
              <b>{info.nombre}</b>
              <span className="etiqueta">Rating {info.elo}</span>
              <p>{info.descripcion}</p>
            </div>
            <button className="rival-cambiar" onClick={() => setNivel(Math.min(ultimo, nivel + 1))} disabled={nivel >= ultimo} aria-label="Rival más difícil">
              <Icono nombre="derecha" tam={20} />
            </button>
          </div>
          <div className="escalera" role="radiogroup" aria-label="Nivel del rival">
            {NIVELES.map((x) => (
              <button
                key={x.n}
                role="radio"
                aria-checked={x.n === nivel}
                aria-label={`Nivel ${x.n}: ${x.nombre}`}
                title={`${x.n}. ${x.nombre} (${x.elo})`}
                className={`${x.n <= nivel ? 'lleno' : ''} ${x.n === nivel ? 'actual' : ''}`}
                style={{ height: 10 + x.n * 2.2 }}
                onClick={() => setNivel(x.n)}
              />
            ))}
          </div>
          <div className="escalera-extremos">
            <span>Más fácil</span>
            <span>Más difícil</span>
          </div>
        </section>

        <section className="tarjeta bloque-config">
          <h2 className="titulo-config">Jugás con</h2>
          <div className="elegir-color" role="radiogroup" aria-label="Color">
            {(['white', 'black', 'azar'] as const).map((c) => (
              <button key={c} role="radio" aria-checked={eleccionColor === c} className={eleccionColor === c ? 'elegido' : ''} onClick={() => setEleccionColor(c)}>
                <i className={`ficha-color ${c}`} aria-hidden="true" />
                {c === 'white' ? 'Blancas' : c === 'black' ? 'Negras' : 'Al azar'}
              </button>
            ))}
          </div>
        </section>

        <details className="tarjeta bloque-config mas-opciones">
          <summary>
            <span>Más opciones</span>
            <small>
              Reloj: {ritmoActual} · Ayudas: {ayudasActual}
            </small>
            <Icono nombre="derecha" tam={16} />
          </summary>
          <div className="opciones-extra">
            <div>
              <h3 className="titulo-config">Reloj</h3>
              <div className="fila">
                {RITMOS.map((r) => (
                  <button key={r.id} className={`boton chico ${ritmo === r.id ? 'primario' : ''}`} onClick={() => setRitmo(r.id)}>
                    {r.nombre}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="titulo-config">Ayudas</h3>
              <SelectorAyudas valor={cfgAyudas} alCambiar={setCfgAyudas} />
            </div>
          </div>
        </details>

        <button className="boton primario grande boton-jugar" onClick={empezar}>
          Jugar contra {info.nombre} <Icono nombre="flecha" tam={18} />
        </button>
      </div>
    );
  }

  const formas = mirando === null ? flechas(ayudas.formas) : [];
  const colorBot = opuesto(color);

  return (
    <div className="zona">
      <div className="zona-tablero">
        {reloj && (
          <div className="fila" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="suave">{nivelInfo.nombre}</span>
            <span className={`reloj ${turno(chess.current) === colorBot && fase === 'jugando' ? 'activo' : ''}`}>{formatoReloj(reloj[colorBot])}</span>
          </div>
        )}
        <Tablero
          fen={vista.fen}
          ultima={vista.ultima}
          orientacion={orientacion}
          mueve={fase === 'jugando' && !pensando && !alerta && !revisando && mirando === null ? color : undefined}
          premover={fase === 'jugando' && !revisando && mirando === null ? color : undefined}
          formas={formas}
          resaltar={mirando === null ? ayudas.resaltar : undefined}
          alMover={alMover}
        />
        {reloj && (
          <div className="fila" style={{ justifyContent: 'space-between', marginTop: 6 }}>
            <span className="suave">Vos</span>
            <span className={`reloj ${turno(chess.current) === color && fase === 'jugando' ? 'activo' : ''} ${reloj[color] < 30000 ? 'poco' : ''}`}>
              {formatoReloj(reloj[color])}
            </span>
          </div>
        )}
      </div>
      <div className="panel">
        {reto && cursoReto && <section className="tarjeta">
          <h2>{cursoReto.nombre}</h2>
          <Texto texto={reto.objetivo} />
          <a href={`#/aperturas/${cursoReto.id}?reto=plan`}>← Volver al reto</a>
        </section>}
        <div className="tarjeta">
          <div className="fila" style={{ justifyContent: 'space-between' }}>
            <div>
              <b>
                Nivel {nivelInfo.n}: {nivelInfo.nombre}
              </b>{' '}
              <span className="suave">({nivelInfo.elo})</span>
            </div>
            <span className="etiqueta">{color === 'white' ? 'Jugás con blancas' : 'Jugás con negras'}</span>
          </div>
          {apertura && (
            <div className="chico suave" style={{ marginTop: 6 }}>
              {apertura.eco} · {apertura.nombre}
            </div>
          )}
          <div style={{ marginTop: 8 }}>
            {fase === 'fin' && resultado ? (
              <div className={`aviso-caja ${resultado.tipo === 'gane' ? 'bien' : resultado.tipo === 'tablas' ? 'info' : 'mal'}`}>
                <b>{resultado.texto}</b>
              </div>
            ) : pensando ? (
              <span className="suave">El bot está pensando…</span>
            ) : chess.current.inCheck() ? (
              <span style={{ color: 'var(--mal)', fontWeight: 600 }}>¡Estás en jaque!</span>
            ) : (
              <span>Te toca mover.</span>
            )}
          </div>
        </div>
        {alerta && (
          <div className="alerta-error">
            <b>¡Esperá!</b> {alerta}
            <div className="fila" style={{ marginTop: 8 }}>
              <button className="boton primario chico" onClick={pensarDeNuevo}>
                Pensar de nuevo
              </button>
              <button className="boton chico" onClick={jugarIgual}>
                Jugarla igual
              </button>
            </div>
          </div>
        )}
        {fase === 'jugando' && <PanelAyudas a={ayudas} activo={!pensando && !alerta && mirando === null} />}
        <ListaJugadas sans={sans} actual={mirando ?? sans.length - 1} alElegir={(i) => setMirando(i >= sans.length - 1 ? null : i)} empiezanNegras={fenInicial.split(' ')[1] === 'b'} />
        <div className="fila">
          {fase === 'jugando' ? (
            <>
              {cfgAyudas.deshacer > 0 && (
                <button className="boton" onClick={deshacer} disabled={pensando || revisando || !sans.length || !ayudas.puedeDeshacer}>
                  <Icono nombre="deshacer" tam={15} /> Deshacer
                </button>
              )}
              <button className="boton" onClick={() => setOrientacion(opuesto(orientacion))}>
                <Icono nombre="girar" tam={15} /> Girar
              </button>
              <button className="boton peligro" onClick={rendirse}>
                <Icono nombre="bandera" tam={15} /> Abandonar
              </button>
            </>
          ) : (
            <>
              {indicePartida !== null && (
                <button className="boton primario" onClick={analizar}>
                  <Icono nombre="analisis" tam={15} /> Analizar partida
                </button>
              )}
              <button className="boton" onClick={empezar}>
                <Icono nombre="repaso" tam={15} /> Revancha
              </button>
              <button className="boton" onClick={() => setFase('config')}>
                Cambiar nivel
              </button>
            </>
          )}
        </div>
        <p className="chico suave">Usá ← → del teclado para revisar jugadas anteriores.</p>
      </div>
    </div>
  );
}
