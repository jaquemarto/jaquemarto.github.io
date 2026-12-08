import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import Tablero, { flechas } from '../chess/Board';
import { leerLinea, type JugadaLinea } from '../chess/lineas';
import { PIEZAS, TABLEROS, cargarPiezasExtra, type JuegoExtra } from '../chess/skins';
import { sonar } from '../chess/sonido';
import { FEN_INICIAL, colorDeFen, figurita, uciASan } from '../chess/util';
import ListaJugadas from '../components/ListaJugadas';
import Texto from '../components/Texto';
import { RETOS } from '../content/aperturas/retos';
import { cuando, type LineaRef } from '../data/repaso';
import { cambiarProgreso, registrarRepaso, useProgreso } from '../store/progreso';

export type ModoPractica = 'ver' | 'aprender' | 'repasar';

const MODOS = { ver: 'Estudiar', aprender: 'Con guía', repasar: 'De memoria' } as const;

function notacion(j: JugadaLinea, san = j.san) {
  const [, turno, , , , numero] = j.fenAntes.split(' ');
  return numero + (turno === 'w' ? '.' : '…') + figurita(san);
}

function idea(j: JugadaLinea) {
  if (j.nota?.texto) return j.nota.texto;
  if (j.san.startsWith('O-O')) return 'El rey se pone a resguardo y la torre entra en juego.';
  const piezas: Record<string, string> = { N: 'El caballo', B: 'El alfil', R: 'La torre', Q: 'La dama', K: 'El rey' };
  const pieza = piezas[j.san[0]] ?? 'El peón';
  const accion = j.san.includes('x') ? 'captura en' : 'va a';
  const desde = j.uci.slice(0, 2);
  const hasta = j.uci.slice(2, 4) as Square;
  const movimiento = `${pieza} de ${desde} ${accion} ${hasta}.`;
  if (j.san.endsWith('#')) return movimiento + ' Es mate. El rival no tiene ninguna respuesta legal al jaque.';
  if (j.san.endsWith('+')) return movimiento + ' Da jaque. La próxima jugada del rival debe proteger al rey.';
  const posicion = new Chess(j.fenDespues);
  const ficha = posicion.get(hasta)!;
  const ataca = (casilla: Square) => posicion.attackers(casilla, ficha.color).includes(hasta);
  const objetivos = posicion.board().flat().filter(p => p && p.color !== ficha.color && p.type !== 'p' && ataca(p.square));
  if (objetivos.length) {
    const nombres = { n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey', p: 'peón' };
    return movimiento + ' Desde ahí ataca ' + objetivos.map(p => nombres[p!.type] + ' en ' + p!.square).join(' y ') + '.';
  }
  const centro: Square[] = ['d4', 'e4', 'd5', 'e5'];
  const controla = centro.filter(ataca);
  if (controla.length) return movimiento + ' Desde ' + hasta + ' controla ' + controla.join(' y ') + ' en el centro.';
  if (centro.includes(hasta)) return movimiento + ' Ocupa una de las cuatro casillas centrales.';
  return movimiento;
}

function AspectoTablero() {
  const { ajustes } = useProgreso();
  const [extras, setExtras] = useState<JuegoExtra[]>([]);
  useEffect(() => { cargarPiezasExtra().then(setExtras); }, []);
  return (
    <details className="aspecto-tablero">
      <summary><span className="icono-casillas" aria-hidden="true" /> Aspecto</summary>
      <div className="opciones-tablero">
        <label>Piezas
          <select value={ajustes.piezas} onChange={(e) => cambiarProgreso((p) => { p.ajustes.piezas = e.target.value; })}>
            {PIEZAS.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
            {extras.map((p) => <option key={p.id} value={'x:' + p.id}>{p.nombre}</option>)}
          </select>
        </label>
        <label>Casillas
          <select value={ajustes.tablero} onChange={(e) => cambiarProgreso((p) => { p.ajustes.tablero = e.target.value; })}>
            {TABLEROS.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
          </select>
        </label>
      </div>
    </details>
  );
}

interface Props {
  actual: LineaRef;
  modoInicial: ModoPractica;
  numero: number;
  cantidad: number;
  repasoGeneral: boolean;
  alSalir: () => void;
  alSiguiente: () => void;
}

export default function PracticaApertura({ actual, modoInicial, numero, cantidad, repasoGeneral, alSalir, alSiguiente }: Props) {
  const progreso = useProgreso();
  const { jugadas, intro } = useMemo(() => leerLinea(actual.linea.pgn), [actual.linea.pgn]);
  const [modo, setModo] = useState(modoInicial);
  const [paso, setPaso] = useState(0);
  const [intento, setIntento] = useState<string | null>(null);
  const [errores, setErrores] = useState(0);
  const [revision, setRevision] = useState(0);
  const [terminada, setTerminada] = useState(false);
  const guardada = useRef(false);
  const yo = actual.curso.color;
  const colorAlumno = yo === 'white' ? 'blancas' : 'negras';
  const anterior = jugadas[paso - 1];
  const siguiente = jugadas[paso];
  const fen = anterior?.fenDespues ?? FEN_INICIAL;
  const meToca = colorDeFen(fen) === yo;
  const recorrido = modo === 'ver' || terminada;
  const deMemoria = modo === 'repasar' && !terminada;
  const desdeInicio = progreso.ajustes.reiniciarLineaAlFallar;
  const bloqueado = !!intento && desdeInicio;
  const mostrarGuia = !recorrido && (modo === 'aprender' || !!intento);
  const totalPropias = jugadas.filter((j) => colorDeFen(j.fenAntes) === yo).length;
  const hechas = jugadas.slice(0, paso).filter((j) => colorDeFen(j.fenAntes) === yo).length;
  const tarjeta = progreso.aperturas[actual.clave];

  useEffect(() => { window.scrollTo(0, 0); }, [actual.clave]);

  useEffect(() => {
    if (recorrido || meToca || !siguiente) return;
    const t = window.setTimeout(() => setPaso(paso + 1), 500);
    return () => window.clearTimeout(t);
  }, [recorrido, meToca, siguiente, paso]);

  useEffect(() => {
    if (recorrido || guardada.current || !jugadas.length || paso !== jugadas.length) return;
    guardada.current = true;
    registrarRepaso(actual.clave, errores === 0);
    sonar(errores ? 'bien' : 'fin');
    setTerminada(true);
  }, [paso, recorrido, jugadas.length, actual.clave, errores]);

  useEffect(() => {
    if (!recorrido) return;
    function navegar(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target instanceof Element && e.target.closest('input, select, textarea'))) return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      setPaso((i) => Math.max(0, Math.min(jugadas.length, i + (e.key === 'ArrowRight' ? 1 : -1))));
    }
    window.addEventListener('keydown', navegar);
    return () => window.removeEventListener('keydown', navegar);
  }, [recorrido, jugadas.length]);

  function reiniciar(nuevoModo: ModoPractica) {
    // Dentro de una práctica, volver al inicio conserva las correcciones para el repaso espaciado.
    if (terminada) setErrores(0);
    guardada.current = false;
    setTerminada(false);
    setIntento(null);
    setPaso(0);
    setModo(nuevoModo);
    setRevision((r) => r + 1);
  }

  function alMover(desde: string, hasta: string, corona = '') {
    if (recorrido || bloqueado || !meToca || !siguiente) return;
    const uci = desde + hasta + corona;
    if (uci === siguiente.uci) {
      setIntento(null);
      setPaso(paso + 1);
    } else {
      setIntento(uciASan(fen, uci));
      setErrores((n) => n + 1);
      setRevision((r) => r + 1);
      sonar('mal');
    }
  }

  const marcas = useMemo(() => {
    if (siguiente && meToca && mostrarGuia) return flechas(['B' + siguiente.uci.slice(0, 4)]);
    if (deMemoria) return [];
    return flechas((anterior?.nota ?? intro)?.formas);
  }, [siguiente, meToca, mostrarGuia, deMemoria, anterior, intro]);
  const ultima = useMemo<Key[] | undefined>(() => anterior
    ? [anterior.uci.slice(0, 2) as Key, anterior.uci.slice(2, 4) as Key] : undefined, [anterior]);
  const sans = jugadas.slice(0, recorrido ? jugadas.length : paso).map((j) => j.san);
  const etiquetaSalir = repasoGeneral ? 'Aperturas' : deMemoria ? 'Volver al repertorio' : actual.curso.nombre;

  function indicacion() {
    if (terminada) return (
      <>
        <p className="panel-contexto">Práctica completada</p>
        <h2>{modo === 'repasar' ? 'Línea de memoria' : 'Línea aprendida'}</h2>
        <p>{errores ? `${errores} ${errores === 1 ? 'corrección' : 'correcciones'}` : 'Sin errores'} · Próximo repaso {cuando(tarjeta.proxima)}.</p>
      </>
    );
    if (modo === 'ver') return (
      <>
        <p className="panel-contexto">Idea de la posición</p>
        <h2>{anterior ? notacion(anterior) : 'Posición inicial'}</h2>
        <Texto texto={anterior ? idea(anterior) : intro?.texto || actual.capitulo.intro} />
      </>
    );
    if (intento && siguiente) return (
      <>
        <p className="panel-contexto">Jugaste {notacion(siguiente, intento)}</p>
        <h2>La línea sigue con {notacion(siguiente)}</h2>
        <Texto texto={idea(siguiente)} />
        {!desdeInicio && <p className="ayuda-breve">Probá de nuevo siguiendo la flecha.</p>}
      </>
    );
    if (meToca && siguiente) return (
      <>
        <p className="panel-contexto">Tu turno · {colorAlumno}</p>
        <h2>{modo === 'aprender' ? `Jugá ${notacion(siguiente)}` : '¿Qué jugarías acá?'}</h2>
        {modo === 'aprender' && <Texto texto={idea(siguiente)} />}
      </>
    );
    return (
      <>
        <p className="panel-contexto">Turno del rival</p>
        <h2>Juegan las {yo === 'white' ? 'negras' : 'blancas'}</h2>
        {modo === 'aprender' && anterior && <Texto texto={idea(anterior)} />}
      </>
    );
  }

  return (
    <article className="estudio-apertura">
      <div className="ruta-apertura">
        <button className="volver-apertura" onClick={alSalir}><span aria-hidden="true">←</span> {etiquetaSalir}</button>
        {cantidad > 1 && <span>Línea {numero} de {cantidad}</span>}
      </div>
      <header className="cabecera-practica">
        <div>
          <p className="nombre-capitulo">{deMemoria
            ? `Capítulo ${actual.curso.capitulos.indexOf(actual.capitulo) + 1} · Línea ${actual.capitulo.lineas.indexOf(actual.linea) + 1}`
            : actual.capitulo.nombre}</p>
          <h1>{deMemoria ? actual.curso.nombre : actual.linea.nombre}</h1>
        </div>
        <div className="modos-practica" role="group" aria-label="Modo de práctica">
          {(Object.keys(MODOS) as ModoPractica[]).map((m) => (
            <button key={m} aria-pressed={modo === m} onClick={() => { if (m !== modo) reiniciar(m); }}>{MODOS[m]}</button>
          ))}
        </div>
      </header>
      <div className="mesa-practica">
        <section className="puesto-tablero" aria-label={`Tablero de práctica con ${colorAlumno}`}>
          <div className="marco-tablero">
            <Tablero fen={fen} orientacion={yo} mueve={!recorrido && !bloqueado && meToca && siguiente ? yo : undefined}
              alMover={alMover} formas={marcas} ultima={ultima} rev={revision} />
          </div>
          <div className="pie-tablero">
            <span className="bando-alumno"><i className={`ficha-bando ${yo}`} aria-hidden="true" /> Jugás con {colorAlumno}</span>
            <AspectoTablero />
          </div>
        </section>
        <div className="panel-practica">
          <section className={`instructor${intento ? ' correccion' : ''}${terminada ? ' completada' : ''}`}>
            <div className="texto-instructor" aria-live="polite" aria-atomic="true">{indicacion()}</div>
            {bloqueado && <button className="accion-estudio" onClick={() => reiniciar(modo)}>Repetir desde el inicio <span aria-hidden="true">↺</span></button>}
            {modo === 'ver' && paso < jugadas.length && (
              <button className="accion-estudio" onClick={() => setPaso(paso + 1)}>
                {paso === 0 ? 'Empezar el estudio' : 'Siguiente jugada'} <span aria-hidden="true">→</span>
              </button>
            )}
            {modo === 'ver' && paso === jugadas.length && (
              <div className="acciones-fin">
                <button className="accion-estudio" onClick={() => reiniciar('aprender')}>Practicar esta línea</button>
                {numero < cantidad && <button className="accion-secundaria" onClick={alSiguiente}>Siguiente estudio <span aria-hidden="true">→</span></button>}
              </div>
            )}
            {terminada && (
              <div className="acciones-fin">
                {numero < cantidad && <button className="accion-estudio" onClick={alSiguiente}>Siguiente línea <span aria-hidden="true">→</span></button>}
                <button className={numero < cantidad ? 'accion-secundaria' : 'accion-estudio'} onClick={() => reiniciar('repasar')}>
                  {modo === 'aprender' ? 'Practicar de memoria' : 'Repetir la línea'}
                </button>
                <a className="enlace-estudio" href={`#/jugar?fen=${encodeURIComponent(jugadas[jugadas.length - 1].fenDespues)}&color=${yo}&nivel=3`}>Jugar desde el final de la línea</a>
                {numero === cantidad && RETOS[actual.curso.id] && (
                  <a className="enlace-estudio" href={`#/aperturas/${actual.curso.id}?reto=plan`}>Resolver un reto de estrategia</a>
                )}
                {numero === cantidad && <button className="enlace-estudio" onClick={alSalir}>Terminar práctica</button>}
              </div>
            )}
            <div className="avance-practica">
              <label htmlFor="progreso-linea">{recorrido ? 'Recorrido' : 'Tus jugadas'}</label>
              <span>{recorrido ? paso : hechas} / {recorrido ? jugadas.length : totalPropias}</span>
              <progress id="progreso-linea" max={recorrido ? jugadas.length : totalPropias} value={recorrido ? paso : hechas} />
            </div>
          </section>
          {!recorrido && (
            <label className="regla-practica">Al fallar
              <select value={desdeInicio ? 'inicio' : 'jugada'} onChange={(e) => cambiarProgreso((p) => { p.ajustes.reiniciarLineaAlFallar = e.target.value === 'inicio'; })}>
                <option value="inicio">Repetir desde el inicio</option>
                <option value="jugada">Reintentar la jugada</option>
              </select>
            </label>
          )}
          <section className="registro-practica" aria-label="Secuencia de la línea">
            <h2>Secuencia</h2>
            {sans.length ? <ListaJugadas sans={sans} actual={paso - 1} alElegir={recorrido ? (i) => setPaso(i + 1) : undefined} />
              : <p className="posicion-inicial">Posición inicial</p>}
            {recorrido && (
              <div className="navegar-linea" role="group" aria-label="Recorrer la línea">
                <button aria-label="Posición inicial" onClick={() => setPaso(0)} disabled={!paso}>⇤</button>
                <button aria-label="Jugada anterior" onClick={() => setPaso(paso - 1)} disabled={!paso}>←</button>
                <button aria-label="Jugada siguiente" onClick={() => setPaso(paso + 1)} disabled={paso === jugadas.length}>→</button>
                <button aria-label="Posición final" onClick={() => setPaso(jugadas.length)} disabled={paso === jugadas.length}>⇥</button>
              </div>
            )}
            {anterior && (terminada || (modo === 'aprender' && meToca && !intento)) && (
              <div className="nota-secuencia"><strong>{notacion(anterior)}</strong><Texto texto={idea(anterior)} /></div>
            )}
          </section>
          {tarjeta && <p className="estado-repaso">Caja {tarjeta.caja} · {tarjeta.aciertos} {tarjeta.aciertos === 1 ? 'acierto' : 'aciertos'} · {tarjeta.errores} {tarjeta.errores === 1 ? 'repaso' : 'repasos'} con error</p>}
        </div>
      </div>
    </article>
  );
}
