// Enciclopedia de aperturas: buscador por nombre o código ECO y explorador jugada por jugada
// de todas las variantes con nombre (≈3.900, base de Lichess).
import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import { parametros } from '../router';
import Icono from '../components/Icono';
import { idVariante, rutaVariante } from '../data/catalogo';
import Tablero from '../chess/Board';
import ListaJugadas from '../components/ListaJugadas';
import { cargarAperturas, nombreDeSecuencia, type Apertura } from '../data/nombres';
import { figurita, jugar, opuesto, type Color } from '../chess/util';

const sinTildes = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Enciclopedia() {
  const [lista, setLista] = useState<Apertura[]>([]);
  const [pagina, setPagina] = useState(0);
  const [error, setError] = useState(false);
  const [busqueda, setBusqueda] = useState(() => parametros().get('q') ?? '');
  const [sans, setSans] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [orientacion, setOrientacion] = useState<Color>('white');

  useEffect(() => {
    const volver = parametros().get('linea');
    cargarAperturas().then(items => {
      setLista(items);
      const previa = items.find(a => idVariante(a) === volver);
      if (previa) { elegir(previa); setBusqueda(previa.nombre); }
    }, () => setError(true));
  }, []);

  const vistos = sans.slice(0, idx);
  const { fen, ultima } = useMemo(() => {
    const c = new Chess();
    let u: Key[] | undefined;
    for (const s of vistos) {
      const m = jugar(c, s);
      if (!m) break;
      u = [m.from as Key, m.to as Key];
    }
    return { fen: c.fen(), ultima: u };
  }, [vistos.join(' ')]); // eslint-disable-line react-hooks/exhaustive-deps

  const nombre = lista.length ? nombreDeSecuencia(vistos) : null;

  const resultados = useMemo(() => {
    const q = sinTildes(busqueda.trim());
    if (!q) return lista;
    const terminos = q.split(/\s+/);
    return lista.filter((a) => terminos.every(t => sinTildes(`${a.eco} ${a.nombre} ${a.original}`).includes(t)));
  }, [busqueda, lista]);

  const exacta = useMemo(() => lista.find(a => a.sans.join('_') === vistos.join('_')), [lista, vistos.join('_')]);

  // Continuaciones: qué jugadas siguientes tienen variantes con nombre.
  const continuaciones = useMemo(() => {
    const n = vistos.length;
    const grupos = new Map<string, { cantidad: number; ejemplo: Apertura }>();
    for (const a of lista) {
      if (a.sans.length <= n) continue;
      let ok = true;
      for (let i = 0; i < n; i++)
        if (a.sans[i] !== vistos[i]) {
          ok = false;
          break;
        }
      if (!ok) continue;
      const sig = a.sans[n];
      const g = grupos.get(sig);
      if (!g) grupos.set(sig, { cantidad: 1, ejemplo: a });
      else {
        g.cantidad++;
        if (a.sans.length < g.ejemplo.sans.length) g.ejemplo = a;
      }
    }
    return [...grupos.entries()].sort((a, b) => b[1].cantidad - a[1].cantidad);
  }, [lista, vistos.join(' ')]); // eslint-disable-line react-hooks/exhaustive-deps

  function elegir(a: Apertura) {
    setSans(a.sans);
    setIdx(a.sans.length);
    setOrientacion(a.nombre.toLowerCase().includes('defensa') ? 'black' : 'white');
    // Al elegir, se vuelve a la vista de la posición (nombre, cómo seguir, jugadas).
    setBusqueda('');
  }

  function avanzar(san: string) {
    setSans([...vistos, san]);
    setIdx(vistos.length + 1);
  }

  function alMover(desde: string, hasta: string, corona?: string) {
    const c = new Chess(fen);
    const m = jugar(c, { from: desde, to: hasta, promotion: corona ?? 'q' });
    if (m) avanzar(m.san);
  }

  if (error) return <p>No se pudo cargar el catálogo. <button onClick={() => location.reload()}>Reintentar</button></p>;
  const buscando = busqueda.trim().length >= 2;
  return (
    <div>
      <header className="cabecera-zona">
        <div>
          <h1>Enciclopedia de aperturas</h1>
          <p>Buscá cualquier apertura por nombre o código ECO, o explorá moviendo las piezas en el tablero.</p>
        </div>
        <label className="buscador-grande">
          <Icono nombre="buscar" tam={19} />
          <input
            type="search"
            placeholder="Siciliana Najdorf, Caro-Kann, B90, London…"
            value={busqueda}
            onChange={(e) => { setBusqueda(e.target.value); setPagina(0); }}
            aria-label="Buscar una apertura"
          />
        </label>
      </header>
      <div className="zona">
        <div className="zona-tablero">
          <Tablero fen={fen} orientacion={orientacion} mueve={fen.split(' ')[1] === 'w' ? 'white' : 'black'} ultima={ultima} alMover={alMover} />
          <div className="barra-tablero">
            <div className="fila" style={{ gap: 4 }}>
              <button className="boton-icono" onClick={() => setIdx(0)} aria-label="Al principio" title="Al principio">
                <Icono nombre="izquierda" tam={16} />
                <Icono nombre="izquierda" tam={16} />
              </button>
              <button className="boton-icono" onClick={() => setIdx(Math.max(0, idx - 1))} aria-label="Jugada anterior" title="Jugada anterior">
                <Icono nombre="izquierda" tam={17} />
              </button>
              <button className="boton-icono" onClick={() => setIdx(Math.min(sans.length, idx + 1))} aria-label="Jugada siguiente" title="Jugada siguiente">
                <Icono nombre="derecha" tam={17} />
              </button>
              <button className="boton-icono" onClick={() => setOrientacion(opuesto(orientacion))} aria-label="Girar el tablero" title="Girar el tablero">
                <Icono nombre="girar" tam={16} />
              </button>
            </div>
            <div className="fila" style={{ gap: 14 }}>
              <a className="enlace" href={`#/jugar?fen=${encodeURIComponent(fen)}&color=${orientacion}`}>
                Jugar desde acá
              </a>
              <a className="enlace" href={`#/analisis?fen=${encodeURIComponent(fen)}`}>
                Analizar
              </a>
            </div>
          </div>
        </div>
        <div className="panel">
          {buscando ? (
            <div className="tarjeta resultados-busqueda">
              <div className="fila" style={{ justifyContent: 'space-between' }}>
                <b>{resultados.length ? `${resultados.length} ${resultados.length === 1 ? 'variante' : 'variantes'}` : 'Nada con ese nombre'}</b>
                <button className="enlace" onClick={() => setBusqueda('')}>
                  Limpiar búsqueda
                </button>
              </div>
              {resultados.length > 0 && (
                <div className="lista-scroll lista-limpia">
                  {resultados.slice(pagina * 50, (pagina + 1) * 50).map((a) => (
                    <button type="button" key={idVariante(a)} className="item" onClick={() => elegir(a)}>
                      <b>{a.nombre}</b>
                      <span className="suave chico">
                        {a.eco} · {a.sans.map(figurita).join(' ')}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {resultados.length > 50 && (
                <div className="fila" style={{ justifyContent: 'space-between' }}>
                  <button className="boton chico" disabled={!pagina} onClick={() => setPagina(pagina - 1)}>
                    Anteriores
                  </button>
                  <span className="suave chico">
                    {pagina * 50 + 1}–{Math.min((pagina + 1) * 50, resultados.length)}
                  </span>
                  <button className="boton chico" disabled={(pagina + 1) * 50 >= resultados.length} onClick={() => setPagina(pagina + 1)}>
                    Siguientes
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="tarjeta posicion-actual">
                <small className="suave">{nombre ? `ECO ${nombre.eco}` : 'Estás viendo'}</small>
                <h2>{nombre ? nombre.nombre : vistos.length ? 'Sin nombre propio' : 'Posición inicial'}</h2>
                {nombre && nombre.original !== nombre.nombre && <div className="suave chico">{nombre.original}</div>}
                {exacta && (
                  <div className="acciones-tarea">
                    <a className="boton primario chico" href={'#/' + rutaVariante(exacta, 'white')}>Practicar con blancas</a>
                    <a className="boton chico" href={'#/' + rutaVariante(exacta, 'black')}>Practicar con negras</a>
                  </div>
                )}
              </div>
              <div className="tarjeta">
                <h3 className="titulo-config" style={{ marginBottom: 10 }}>Por dónde seguir</h3>
                {continuaciones.length ? (
                  <div className="lista-scroll lista-limpia" style={{ maxHeight: 300 }}>
                    {continuaciones.slice(0, 30).map(([san, g]) => (
                      <button type="button" key={san} className="item continuacion" onClick={() => avanzar(san)}>
                        <b className="jugada-san">{figurita(san)}</b>
                        <span className="nombre-cont">{g.ejemplo.nombre}</span>
                        <span className="suave chico">{g.cantidad}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="suave chico" style={{ margin: 0 }}>No hay más variantes con nombre desde acá.</p>
                )}
              </div>
              {sans.length > 0 && <ListaJugadas sans={sans} actual={idx - 1} alElegir={(i) => setIdx(i + 1)} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

