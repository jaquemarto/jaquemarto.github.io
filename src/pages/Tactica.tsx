// Táctica: puzzles reales de Lichess con rating propio, por tema, y contrarreloj.
import { useEffect, useMemo, useRef, useState } from 'react';
import Secuencia from '../components/Secuencia';
import { elegirPuzzle, nuevoRating, type Puzzle } from '../data/puzzles';
import { TEMAS, NOMBRE_TEMA } from '../data/temas';
import { cambiarProgreso, sumarHoy, useProgreso, diaDeHoy } from '../store/progreso';
import { parametros, ir } from '../router';
import { sonar } from '../chess/sonido';
import Icono from '../components/Icono';

type Modo = 'normal' | 'tema' | 'contrarreloj';

export default function Tactica() {
  const p = useProgreso();
  const q = parametros();
  const [modo, setModo] = useState<Modo>(q.get('tema') ? 'tema' : 'normal');
  const [tema, setTema] = useState<string>(q.get('tema') ?? 'fork');
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [n, setN] = useState(0); // para reiniciar el tablero
  const [resultado, setResultado] = useState<null | boolean>(null);
  const [verSol, setVerSol] = useState(0);
  const [cambio, setCambio] = useState<number | null>(null);
  const [fenActual, setFenActual] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mostrarTemas, setMostrarTemas] = useState(false);
  // Contrarreloj
  const [rush, setRush] = useState<{ activo: boolean; fin: number; puntos: number; vidas: number; nivel: number; mejor: number } | null>(null);
  const [ahora, setAhora] = useState(Date.now());
  const vistos = useMemo(() => new Set(p.puzzles.vistos), [p.puzzles.vistos]);
  const dia = diaDeHoy(p);
  const rushRef = useRef(rush);
  rushRef.current = rush;

  async function siguiente(nivelForzado?: number) {
    setCargando(true);
    setResultado(null);
    setCambio(null);
    const rating = nivelForzado ?? p.puzzles.rating;
    const pz = await elegirPuzzle(rating, vistos, modo === 'tema' ? tema : undefined);
    setPuzzle(pz);
    setN((x) => x + 1);
    setCargando(false);
  }

  useEffect(() => {
    if (modo !== 'contrarreloj') siguiente();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo, tema]);

  useEffect(() => {
    if (!rush?.activo) return;
    const t = setInterval(() => {
      setAhora(Date.now());
      if (Date.now() >= (rushRef.current?.fin ?? 0)) terminarRush();
    }, 200);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rush?.activo]);

  function terminarRush() {
    const r = rushRef.current;
    if (!r?.activo) return;
    sonar('fin');
    const mejor = Math.max(r.puntos, Number(localStorage.getItem('escuela-ajedrez.rush') ?? 0));
    localStorage.setItem('escuela-ajedrez.rush', String(mejor));
    setRush({ ...r, activo: false, mejor });
  }

  function empezarRush() {
    const mejor = Number(localStorage.getItem('escuela-ajedrez.rush') ?? 0);
    setRush({ activo: true, fin: Date.now() + 3 * 60_000, puntos: 0, vidas: 3, nivel: 500, mejor });
    siguiente(500);
  }

  function alTerminar(ok: boolean) {
    if (!puzzle) return;
    setResultado(ok);
    if (modo === 'contrarreloj') {
      const r = rushRef.current;
      if (!r?.activo) return;
      const nuevo = { ...r, puntos: r.puntos + (ok ? 1 : 0), vidas: r.vidas - (ok ? 0 : 1), nivel: r.nivel + (ok ? 60 : 0) };
      setRush(nuevo);
      if (nuevo.vidas <= 0) {
        rushRef.current = nuevo;
        terminarRush();
        return;
      }
      setTimeout(() => siguiente(nuevo.nivel), ok ? 350 : 1200);
      return;
    }
    const antes = p.puzzles.rating;
    const despues = nuevoRating(antes, puzzle.rating, ok, p.puzzles.resueltos + p.puzzles.fallados);
    setCambio(despues - antes);
    cambiarProgreso((x) => {
      x.puzzles.rating = despues;
      if (ok) {
        x.puzzles.resueltos++;
        x.puzzles.racha++;
      } else {
        x.puzzles.fallados++;
        x.puzzles.racha = 0;
      }
      x.puzzles.vistos = [puzzle.id, ...x.puzzles.vistos].slice(0, 5000);
      x.puzzles.historial = [{ id: puzzle.id, ok, rating: puzzle.rating, fecha: new Date().toISOString() }, ...x.puzzles.historial].slice(0, 300);
    });
    sumarHoy('puzzles');
    if (ok) sumarHoy('puzzlesBien');
  }

  const grupos = useMemo(() => {
    const g = new Map<string, typeof TEMAS>();
    for (const t of TEMAS) g.set(t.grupo, [...(g.get(t.grupo) ?? []), t]);
    return [...g.entries()];
  }, []);

  const temaInfo = TEMAS.find((t) => t.id === tema);
  const ultimos = p.puzzles.historial.slice(0, 20);
  const aciertoReciente = ultimos.length ? Math.round((100 * ultimos.filter((h) => h.ok).length) / ultimos.length) : null;
  const segundos = rush ? Math.max(0, Math.ceil((rush.fin - ahora) / 1000)) : 0;

  return (
    <div className="zona">
      <div className="zona-tablero">
        {modo === 'contrarreloj' && !rush?.activo ? (
          <div className="tarjeta" style={{ aspectRatio: '1 / 1', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
            <div>
              <h2>Contrarreloj: 3 minutos</h2>
              <p className="suave">Resolvé todos los puzzles que puedas. Empiezan fáciles y se ponen difíciles. Tres errores y se termina.</p>
              {rush && !rush.activo && (
                <p style={{ fontSize: '1.3rem' }}>
                  Resultado: <b>{rush.puntos}</b> · Récord: <b>{rush.mejor}</b>
                </p>
              )}
              <button className="boton primario" onClick={empezarRush}>
                ▶ Empezar
              </button>
            </div>
          </div>
        ) : puzzle ? (
          <Secuencia
            key={puzzle.id + n}
            fen={puzzle.fen}
            previa={puzzle.jugadas[0]}
            solucion={puzzle.jugadas.slice(1)}
            reintentos={false}
            alTerminar={alTerminar}
            verSolucion={verSol}
            alCambiarFen={setFenActual}
          />
        ) : (
          <div className="tarjeta">{cargando ? 'Cargando puzzles…' : 'No hay más puzzles de este tema cerca de tu nivel. Probá otro tema.'}</div>
        )}
      </div>
      <div className="panel">
        <div className="segmentado" role="tablist" aria-label="Modo">
          {(['normal', 'tema', 'contrarreloj'] as Modo[]).map((m) => (
            <button key={m} role="tab" aria-selected={modo === m} onClick={() => { setModo(m); setRush(null); }}>
              {m === 'normal' ? 'Entrenamiento' : m === 'tema' ? 'Por tema' : 'Contrarreloj'}
            </button>
          ))}
        </div>

        {modo === 'tema' && (
          <div className="tarjeta tema-actual">
            <div className="fila" style={{ justifyContent: 'space-between', flexWrap: 'nowrap' }}>
              <div style={{ minWidth: 0 }}>
                <div className="suave chico">Tema</div>
                <b>{temaInfo?.nombre}</b>
                <div className="chico suave">{temaInfo?.explicacion}</div>
              </div>
              <button className="boton chico" onClick={() => setMostrarTemas(!mostrarTemas)}>
                {mostrarTemas ? 'Cerrar' : 'Cambiar'}
              </button>
            </div>
            {mostrarTemas && (
              <div className="lista-temas">
                {grupos.map(([g, lista]) => (
                  <div key={g}>
                    <div className="chico suave" style={{ fontWeight: 600, marginBottom: 6 }}>{g}</div>
                    <div className="fila" style={{ gap: 6 }}>
                      {lista.map((t) => (
                        <button key={t.id} className={`boton chico ${t.id === tema ? 'primario' : ''}`} onClick={() => { setTema(t.id); setMostrarTemas(false); }}>
                          {t.nombre}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {modo === 'contrarreloj' ? (
          <div className="tarjeta tarea-puzzle">
            {rush?.activo ? (
              <div className="marcador-rush">
                <div>
                  <small>Puntos</small>
                  <b>{rush.puntos}</b>
                </div>
                <div>
                  <small>Tiempo</small>
                  <b className={segundos < 30 ? 'poco' : ''}>
                    {Math.floor(segundos / 60)}:{String(segundos % 60).padStart(2, '0')}
                  </b>
                </div>
                <div>
                  <small>Vidas</small>
                  <b className="vidas">{'❤'.repeat(rush.vidas)}<span>{'♡'.repeat(3 - rush.vidas)}</span></b>
                </div>
              </div>
            ) : (
              <p className="suave" style={{ margin: 0 }}>La contrarreloj entrena la velocidad para ver patrones. No cambia tu rating.</p>
            )}
          </div>
        ) : (
          puzzle && (
            <div className={`tarjeta tarea-puzzle ${resultado === true ? 'bien' : resultado === false ? 'mal' : ''}`}>
              {resultado === null ? (
                <>
                  <h2>Encontrá la mejor jugada</h2>
                  <p className="suave">Antes de mover, revisá: jaques, capturas y amenazas.</p>
                </>
              ) : (
                <>
                  <h2>{resultado ? '¡Resuelto!' : 'No era esa jugada'}</h2>
                  <p className="suave">
                    {resultado ? 'Muy bien. ' : 'Mirá la solución y fijate por qué funciona. '}
                    Puzzle {puzzle.rating}
                    {puzzle.temas.some((t) => NOMBRE_TEMA[t]) && ' · '}
                    {puzzle.temas
                      .filter((t) => NOMBRE_TEMA[t])
                      .map((t) => NOMBRE_TEMA[t])
                      .join(' · ')}
                  </p>
                  <div className="acciones-tarea">
                    <button className="boton primario" onClick={() => siguiente()}>
                      Siguiente puzzle <Icono nombre="flecha" tam={16} />
                    </button>
                    {resultado === false && (
                      <button className="boton" onClick={() => setVerSol((v) => v + 1)}>
                        Ver solución
                      </button>
                    )}
                  </div>
                  <div className="acciones-tarea secundarias">
                    <button className="enlace" onClick={() => ir(`analisis?fen=${encodeURIComponent(fenActual)}`)}>
                      Analizar la posición
                    </button>
                    <a className="enlace" href={`https://lichess.org/training/${puzzle.id}`} target="_blank" rel="noreferrer">
                      Ver en Lichess
                    </a>
                  </div>
                </>
              )}
            </div>
          )
        )}

        {modo !== 'contrarreloj' && (
          <div className="tarjeta stats-tactica">
            <div>
              <small>Tu rating</small>
              <b>
                {p.puzzles.rating}
                {cambio !== null && (
                  <span className={cambio >= 0 ? 'sube' : 'baja'}>
                    {cambio >= 0 ? '+' : ''}
                    {cambio}
                  </span>
                )}
              </b>
            </div>
            <div>
              <small>Hoy</small>
              <b>{dia.puzzles}</b>
            </div>
            <div>
              <small>Racha</small>
              <b>{p.puzzles.racha}</b>
            </div>
            <div>
              <small>Últimos 20</small>
              <b>{aciertoReciente !== null ? `${aciertoReciente}%` : '—'}</b>
            </div>
          </div>
        )}
        <p className="chico suave consejo-panel">
          Consejo: 20–30 puzzles por día, sin apuro. Si fallás uno, mirá la solución y entendé <i>por qué</i> funciona. Los puzzles
          son de la base pública de Lichess.
        </p>
      </div>
    </div>
  );
}
