// Dos personas en el mismo tablero. Cada jugador puede tener sus propias ayudas (pistas,
// mejor jugada, deshacer, aviso de errores, piezas en peligro), su propio tiempo y hasta una
// ventaja de material (el que juega mejor empieza sin alguna pieza).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { flechas } from '../chess/Board';
import ListaJugadas from '../components/ListaJugadas';
import { PRESETS, PanelAyudas, SIN_LIMITE, SelectorAyudas, useAyudas, type ConfigAyudas } from '../components/Ayudas';
import { FEN_INICIAL, figurita, jugar, material, opuesto, turno, type Color } from '../chess/util';
import { perdidaDeJugada } from '../chess/pistas';
import { cambiarProgreso, sumarHoy, type PartidaGuardada } from '../store/progreso';
import { useNombreApertura } from '../data/nombres';
import { ir } from '../router';
import { sonar } from '../chess/sonido';
import Icono from '../components/Icono';

interface Jugador {
  nombre: string;
  ayudas: ConfigAyudas;
  minutos: number; // 0 = sin reloj
}

interface Config {
  jugadores: [Jugador, Jugador];
  blancas: 0 | 1; // qué jugador lleva las blancas
  ventaja: { quien: 0 | 1; pieza: 'ninguna' | 'peon' | 'caballo' | 'torre' | 'dama' };
  girar: boolean; // girar el tablero después de cada jugada
}

const CLAVE = 'escuela-ajedrez.dos-jugadores';
const PIEZAS_VENTAJA = [
  { id: 'ninguna', nombre: 'Sin ventaja' },
  { id: 'peon', nombre: 'Sin el peón f' },
  { id: 'caballo', nombre: 'Sin un caballo' },
  { id: 'torre', nombre: 'Sin una torre' },
  { id: 'dama', nombre: 'Sin la dama' },
] as const;

function porDefecto(): Config {
  return {
    jugadores: [
      { nombre: 'Jugador 1', ayudas: PRESETS[0].config, minutos: 0 },
      { nombre: 'Jugador 2', ayudas: PRESETS[2].config, minutos: 0 },
    ],
    blancas: 0,
    ventaja: { quien: 0, pieza: 'ninguna' },
    girar: false,
  };
}

function leer(): Config {
  try {
    return { ...porDefecto(), ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
  } catch {
    return porDefecto();
  }
}

/** Posición inicial quitándole una pieza al jugador que da ventaja. */
function fenConVentaja(color: Color, pieza: Config['ventaja']['pieza']): string {
  if (pieza === 'ninguna') return FEN_INICIAL;
  const c = new Chess();
  const fila = color === 'white' ? '1' : '8';
  const casilla = { peon: 'f' + (color === 'white' ? '2' : '7'), caballo: 'b' + fila, torre: 'a' + fila, dama: 'd' + fila }[pieza];
  c.remove(casilla as never);
  const partes = c.fen().split(' ');
  if (pieza === 'torre') partes[2] = partes[2].replace(color === 'white' ? 'Q' : 'q', '') || '-';
  return partes.join(' ');
}

function formatoReloj(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function DosJugadores() {
  const [config, setConfig] = useState<Config>(leer);
  const [fase, setFase] = useState<'config' | 'jugando' | 'fin'>('config');
  const [fenInicial, setFenInicial] = useState(FEN_INICIAL);
  const chess = useRef(new Chess());
  const [fen, setFen] = useState(FEN_INICIAL);
  const [sans, setSans] = useState<string[]>([]);
  const [ultima, setUltima] = useState<Key[] | undefined>();
  const [orientacion, setOrientacion] = useState<Color>('white');
  const [alerta, setAlerta] = useState<{ texto: string; fenAntes: string } | null>(null);
  const [revisando, setRevisando] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);
  const [reloj, setReloj] = useState<Record<Color, number> | null>(null);
  const [indice, setIndice] = useState<number | null>(null);
  const relojRef = useRef(reloj);
  relojRef.current = reloj;
  const apertura = useNombreApertura(sans, fenInicial);

  const colorDe = (i: 0 | 1): Color => (config.blancas === i ? 'white' : 'black');
  const jugadorDe = (c: Color): 0 | 1 => (colorDe(0) === c ? 0 : 1);
  const enCurso = fase === 'jugando';
  const lado = turno(chess.current);
  const a0 = useAyudas(fen, colorDe(0), enCurso && !alerta && lado === colorDe(0), config.jugadores[0].ayudas);
  const a1 = useAyudas(fen, colorDe(1), enCurso && !alerta && lado === colorDe(1), config.jugadores[1].ayudas);
  const ayudas = [a0, a1];

  function guardarConfig(c: Config) {
    setConfig(c);
    localStorage.setItem(CLAVE, JSON.stringify(c));
  }
  const setJugador = (i: 0 | 1, cambios: Partial<Jugador>) => {
    const js = [...config.jugadores] as Config['jugadores'];
    js[i] = { ...js[i], ...cambios };
    guardarConfig({ ...config, jugadores: js });
  };

  function actualizar() {
    const c = chess.current;
    setFen(c.fen());
    setSans(c.history());
    const h = c.history({ verbose: true });
    const u = h[h.length - 1];
    setUltima(u ? [u.from as Key, u.to as Key] : undefined);
    if (config.girar) setOrientacion(turno(c));
  }

  function empezar() {
    const fi = fenConVentaja(colorDe(config.ventaja.quien), config.ventaja.pieza);
    setFenInicial(fi);
    chess.current = new Chess(fi);
    setResultado(null);
    setAlerta(null);
    setIndice(null);
    a0.reiniciar();
    a1.reiniciar();
    const m0 = config.jugadores[0].minutos;
    const m1 = config.jugadores[1].minutos;
    setReloj(m0 || m1 ? ({ [colorDe(0)]: (m0 || Infinity) * 60000, [colorDe(1)]: (m1 || Infinity) * 60000 } as Record<Color, number>) : null);
    setOrientacion('white');
    setFase('jugando');
    actualizar();
  }

  function terminar(texto: string, ganador: Color | null) {
    setResultado(texto);
    setFase('fin');
    sonar('fin');
    const partida: PartidaGuardada = {
      fecha: new Date().toISOString(),
      nivel: 0,
      color: 'white',
      resultado: ganador === null ? 'tablas' : ganador === 'white' ? 'gane' : 'perdi',
      pgn: chess.current.history().join(' '),
      fenInicial: fenInicial !== FEN_INICIAL ? fenInicial : undefined,
      modo: 'dos',
      nombres: { white: config.jugadores[jugadorDe('white')].nombre, black: config.jugadores[jugadorDe('black')].nombre },
    };
    // Una partida sin jugadas (abandonada al empezar) no se guarda en el historial.
    if (!chess.current.history().length) return;
    cambiarProgreso((p) => {
      p.partidas.unshift(partida);
      p.partidas = p.partidas.slice(0, 60);
    });
    setIndice(0);
    if (chess.current.history().length >= 10) sumarHoy('partidas');
  }

  function revisarFin() {
    const c = chess.current;
    if (!c.isGameOver()) return;
    if (c.isCheckmate()) {
      const g = opuesto(turno(c));
      terminar(`¡Jaque mate! Gana ${config.jugadores[jugadorDe(g)].nombre}.`, g);
    } else terminar('Tablas.', null);
  }

  async function alMover(desde: string, hasta: string, corona?: string) {
    if (!enCurso || alerta || revisando) return;
    const fenAntes = chess.current.fen();
    const quien = turno(chess.current);
    const m = jugar(chess.current, { from: desde, to: hasta, promotion: corona ?? 'q' });
    if (!m) {
      actualizar();
      return;
    }
    actualizar();
    const cfg = config.jugadores[jugadorDe(quien)].ayudas;
    if (cfg.alerta && !chess.current.isCheckmate()) {
      setRevisando(true);
      const r = await perdidaDeJugada(fenAntes, chess.current.fen());
      setRevisando(false);
      if (r.perdida >= 0.25) {
        sonar('mal');
        setAlerta({ texto: `${config.jugadores[jugadorDe(quien)].nombre}, esa jugada (${figurita(m.san)}) parece un error grave. ${r.explicacion}`, fenAntes });
        return;
      }
    }
    revisarFin();
  }

  function pensarDeNuevo() {
    chess.current.undo();
    setAlerta(null);
    actualizar();
  }

  function deshacer(i: 0 | 1) {
    const c = chess.current;
    const mio = colorDe(i);
    if (!c.history().length) return;
    c.undo(); // si la última fue del rival, se deshace también la mía
    if (turno(c) !== mio && c.history().length) c.undo();
    ayudas[i].usarDeshacer();
    setAlerta(null);
    actualizar();
  }

  // Reloj
  useEffect(() => {
    if (fase !== 'jugando' || !reloj) return;
    const t = setInterval(() => {
      const r = relojRef.current;
      if (!r) return;
      const l = turno(chess.current);
      if (!Number.isFinite(r[l])) return;
      const nuevo = { ...r, [l]: r[l] - 100 };
      setReloj(nuevo);
      if (nuevo[l] <= 0) terminar(`Se le terminó el tiempo a ${config.jugadores[jugadorDe(l)].nombre}.`, opuesto(l));
    }, 100);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase, reloj === null]);

  const mat = useMemo(() => material(new Chess(fen)), [fen]);

  // ---------- Configuración ----------
  if (fase === 'config') {
    const presetDe = (c: ConfigAyudas) => PRESETS.find((x) => JSON.stringify(x.config) === JSON.stringify(c))?.id ?? 'personal';
    const tarjetaJugador = (i: 0 | 1) => {
      const j = config.jugadores[i];
      const preset = presetDe(j.ayudas);
      return (
        <div className="jugador-config">
          <i className={`ficha-color ${colorDe(i)}`} aria-hidden="true" />
          <span className="suave chico">{colorDe(i) === 'white' ? 'Blancas · empieza' : 'Negras'}</span>
          <input type="text" className="nombre-jugador" value={j.nombre} onChange={(e) => setJugador(i, { nombre: e.target.value })} aria-label={`Nombre del jugador ${i + 1}`} />
          <label className="campo-config">
            <span>Ayudas</span>
            <select value={preset} onChange={(e) => { const x = PRESETS.find((q) => q.id === e.target.value); if (x) setJugador(i, { ayudas: x.config }); }}>
              {PRESETS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.nombre}
                </option>
              ))}
              {preset === 'personal' && <option value="personal">A medida</option>}
            </select>
          </label>
          <label className="campo-config">
            <span>Reloj</span>
            <select value={j.minutos} onChange={(e) => setJugador(i, { minutos: +e.target.value })}>
              {[0, 3, 5, 10, 15, 20, 30].map((m) => (
                <option key={m} value={m}>
                  {m ? `${m} min` : 'Sin reloj'}
                </option>
              ))}
            </select>
          </label>
        </div>
      );
    };
    const blanco = config.blancas;
    const negro = (1 - config.blancas) as 0 | 1;
    return (
      <div className="pagina-flujo jugar-config">
        <header className="cabecera-flujo">
          <h1>Dos jugadores</h1>
          <p>Para jugar en la misma compu, uno contra otro. Cada uno puede tener ayudas distintas, así la partida es pareja.</p>
        </header>

        <section className="tarjeta bloque-config">
          <h2 className="titulo-config">Jugadores</h2>
          <div className="par-jugadores">
            {tarjetaJugador(blanco)}
            <button className="rival-cambiar cambiar-colores" onClick={() => guardarConfig({ ...config, blancas: config.blancas === 0 ? 1 : 0 })} aria-label="Cambiar colores" title="Cambiar colores">
              <Icono nombre="girar" tam={18} />
            </button>
            {tarjetaJugador(negro)}
          </div>
        </section>

        <details className="tarjeta bloque-config mas-opciones">
          <summary>
            <span>Más opciones</span>
            <small>
              {config.ventaja.pieza === 'ninguna' ? 'Sin ventaja' : 'Con ventaja de material'}
              {config.girar ? ' · tablero que gira' : ''}
            </small>
            <Icono nombre="derecha" tam={16} />
          </summary>
          <div className="opciones-extra">
            <label className="fila">
              <input type="checkbox" checked={config.girar} onChange={(e) => guardarConfig({ ...config, girar: e.target.checked })} />
              Girar el tablero en cada turno
            </label>
            <div>
              <h3 className="titulo-config">Ventaja de material</h3>
              <div className="fila">
                <select value={config.ventaja.quien} onChange={(e) => guardarConfig({ ...config, ventaja: { ...config.ventaja, quien: +e.target.value as 0 | 1 } })}>
                  {([0, 1] as const).map((i) => (
                    <option key={i} value={i}>
                      {config.jugadores[i].nombre} juega
                    </option>
                  ))}
                </select>
                <select
                  value={config.ventaja.pieza}
                  onChange={(e) => guardarConfig({ ...config, ventaja: { ...config.ventaja, pieza: e.target.value as Config['ventaja']['pieza'] } })}
                >
                  {PIEZAS_VENTAJA.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <p className="suave chico" style={{ margin: '8px 0 0' }}>
                Si uno gana siempre, primero sumale ayudas al otro; si sigue despareja, dale ventaja de material (peón → caballo → torre) o menos tiempo al que
                juega mejor.
              </p>
            </div>
            {([0, 1] as const).map((i) => (
              <div key={i}>
                <h3 className="titulo-config">Ayudas de {config.jugadores[i].nombre}, en detalle</h3>
                <SelectorAyudas valor={config.jugadores[i].ayudas} alCambiar={(c) => setJugador(i, { ayudas: c })} />
              </div>
            ))}
          </div>
        </details>

        <button className="boton primario grande boton-jugar" onClick={empezar}>
          Empezar partida <Icono nombre="flecha" tam={18} />
        </button>
      </div>
    );
  }

  // ---------- Partida ----------
  const activo = jugadorDe(lado);
  const aActiva = ayudas[activo];
  const arriba = jugadorDe(opuesto(orientacion));
  const abajo = jugadorDe(orientacion);

  const tarjeta = (i: 0 | 1) => {
    const c = colorDe(i);
    const dif = c === 'white' ? mat.w - mat.b : mat.b - mat.w;
    const ultimaFueMia = sans.length > 0 && lado !== c;
    const puede = enCurso && !revisando && ayudas[i].puedeDeshacer && sans.length > 0 && (ultimaFueMia || sans.length > 1);
    return (
      <div className={`jugador ${enCurso && lado === c ? 'turno' : ''}`}>
        <span style={{ fontSize: '1.4rem' }}>{c === 'white' ? '♔' : '♚'}</span>
        <span style={{ flex: 1 }}>
          <span className="nombre">{config.jugadores[i].nombre}</span> {dif > 0 && <span className="material">+{dif}</span>}
        </span>
        {config.jugadores[i].ayudas.deshacer > 0 && (
          <button className="boton chico" disabled={!puede} onClick={() => deshacer(i)} title="Deshacer tu última jugada (te quedan estas)">
            <Icono nombre="deshacer" tam={15} />{config.jugadores[i].ayudas.deshacer < SIN_LIMITE && ` ${Math.max(0, config.jugadores[i].ayudas.deshacer - ayudas[i].deshacerUsados)}`}
          </button>
        )}
        {reloj && Number.isFinite(reloj[c]) && <span className={`reloj ${enCurso && lado === c ? 'activo' : ''} ${reloj[c] < 30000 ? 'poco' : ''}`}>{formatoReloj(reloj[c])}</span>}
      </div>
    );
  };

  return (
    <div className="zona">
      <div className="zona-tablero columna" style={{ gap: 8 }}>
        {tarjeta(arriba)}
        <Tablero
          fen={fen}
          ultima={ultima}
          orientacion={orientacion}
          mueve={enCurso && !alerta && !revisando ? lado : undefined}
          formas={flechas(aActiva.formas)}
          resaltar={aActiva.resaltar}
          alMover={alMover}
        />
        {tarjeta(abajo)}
      </div>
      <div className="panel">
        <div className="tarjeta">
          {resultado ? (
            <div className="aviso-caja bien">
              <b>{resultado}</b>
            </div>
          ) : (
            <div>
              Le toca a <b>{config.jugadores[activo].nombre}</b> ({lado === 'white' ? 'blancas' : 'negras'})
              {chess.current.inCheck() && <span style={{ color: 'var(--mal)', fontWeight: 700 }}> — ¡jaque!</span>}
              {revisando && <span className="suave"> · revisando la jugada…</span>}
            </div>
          )}
          {apertura && (
            <div className="suave chico" style={{ marginTop: 4 }}>
              {apertura.eco} · {apertura.nombre}
            </div>
          )}
        </div>
        {alerta && (
          <div className="alerta-error">
            <b>¡Esperá!</b> {alerta.texto}
            <div className="fila" style={{ marginTop: 8 }}>
              <button className="boton primario chico" onClick={pensarDeNuevo}>
                Pensar de nuevo
              </button>
              <button
                className="boton chico"
                onClick={() => {
                  setAlerta(null);
                  revisarFin();
                }}
              >
                Jugarla igual
              </button>
            </div>
          </div>
        )}
        {enCurso && <PanelAyudas a={aActiva} activo={!alerta} nombre={config.jugadores[activo].nombre} />}
        <ListaJugadas sans={sans} actual={sans.length - 1} empiezanNegras={fenInicial.split(' ')[1] === 'b'} />
        <div className="fila">
          {enCurso ? (
            <>
              <button className="boton" onClick={() => setOrientacion(opuesto(orientacion))}>
                <Icono nombre="girar" tam={15} /> Girar
              </button>
              <button className="boton" onClick={() => terminar('Tablas de común acuerdo.', null)}>
                ½ Tablas
              </button>
              <button className="boton peligro" onClick={() => terminar(`${config.jugadores[activo].nombre} abandonó.`, opuesto(lado))}>
                <Icono nombre="bandera" tam={15} /> Abandona {config.jugadores[activo].nombre}
              </button>
            </>
          ) : (
            <>
              {indice !== null && (
                <button className="boton primario" onClick={() => ir(`analisis?partida=${indice}`)}>
                  <Icono nombre="analisis" tam={15} /> Analizar partida
                </button>
              )}
              <button
                className="boton"
                onClick={() => {
                  guardarConfig({ ...config, blancas: config.blancas === 0 ? 1 : 0 });
                  setFase('config');
                }}
              >
                <Icono nombre="repaso" tam={15} /> Otra (cambiando colores)
              </button>
              <button className="boton" onClick={() => setFase('config')}>
                Ajustes de la partida
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

