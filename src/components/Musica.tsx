// Música de fondo con tus propios archivos (mp3, m4a, ogg…).
// Las canciones se eligen desde la computadora y se guardan en el navegador (IndexedDB),
// así quedan para la próxima vez. Nada se sube a internet. Volumen bajo por defecto.
import { useEffect, useRef, useState } from 'react';
import Icono from './Icono';
import { ReproductorFlotante, SeccionYouTube, useYouTube } from './MusicaYouTube';

interface Cancion {
  id: string;
  nombre: string;
  /** Nombre original del archivo: ordena por número de pista. */
  orden?: string;
  archivo: Blob;
}

const BASE = 'escuela-ajedrez-musica';
const AJUSTES = 'escuela-ajedrez.musica';

function abrir(): Promise<IDBDatabase> {
  return new Promise((ok, mal) => {
    const r = indexedDB.open(BASE, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('canciones', { keyPath: 'id' });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => mal(r.error);
  });
}
async function leerTodas(): Promise<Cancion[]> {
  const db = await abrir();
  return new Promise((ok) => {
    const r = db.transaction('canciones').objectStore('canciones').getAll();
    r.onsuccess = () => ok((r.result as Cancion[]).sort((a, b) => (a.orden ?? a.nombre).localeCompare(b.orden ?? b.nombre, 'es', { numeric: true })));
    r.onerror = () => ok([]);
  });
}
async function guardar(c: Cancion[]) {
  const db = await abrir();
  const tx = db.transaction('canciones', 'readwrite');
  c.forEach((x) => tx.objectStore('canciones').put(x));
  return new Promise((ok) => (tx.oncomplete = ok));
}
async function borrarTodas() {
  const db = await abrir();
  const tx = db.transaction('canciones', 'readwrite');
  tx.objectStore('canciones').clear();
  return new Promise((ok) => (tx.oncomplete = ok));
}

const nombreLindo = (archivo: string) =>
  archivo
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[\s._-]+/, '')
    .replace(/[_]+/g, ' ')
    .trim();

export default function Musica() {
  const [abierto, setAbierto] = useState(false);
  const [lista, setLista] = useState<Cancion[]>([]);
  const [actual, setActual] = useState(0);
  const [sonando, setSonando] = useState(false);
  const guardados = JSON.parse(localStorage.getItem(AJUSTES) ?? '{}');
  const [volumen, setVolumen] = useState<number>(guardados.volumen ?? 0.15);
  const audio = useRef<HTMLAudioElement | null>(null);
  const url = useRef<string | null>(null);
  const caja = useRef<HTMLDivElement>(null);
  const largo = useRef(0);
  largo.current = lista.length;
  const sonandoRef = useRef(false);
  sonandoRef.current = sonando;
  const [fuente, setFuente] = useState<'youtube' | 'archivos'>(guardados.fuente ?? 'youtube');
  // Si arranca YouTube, se pausan tus archivos (y al revés).
  const yt = useYouTube(() => {
    audio.current?.pause();
    setSonando(false);
  });
  useEffect(() => {
    localStorage.setItem(AJUSTES, JSON.stringify({ ...JSON.parse(localStorage.getItem(AJUSTES) ?? '{}'), fuente }));
  }, [fuente]);

  useEffect(() => {
    leerTodas().then((l) => {
      setLista(l);
      setActual(Math.min(guardados.indice ?? 0, Math.max(0, l.length - 1)));
    });
    const a = new Audio();
    audio.current = a;
    // Al terminar una canción pasa a la siguiente (y vuelve a empezar al final de la lista).
    a.addEventListener('ended', () => setActual((i) => (largo.current ? (i + 1) % largo.current : 0)));
    return () => {
      audio.current?.pause();
      if (url.current) URL.revokeObjectURL(url.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cargar la canción actual
  useEffect(() => {
    const a = audio.current;
    const c = lista[actual];
    if (!a || !c) return;
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = URL.createObjectURL(c.archivo);
    a.src = url.current;
    if (sonandoRef.current) a.play().catch(() => setSonando(false));
    localStorage.setItem(AJUSTES, JSON.stringify({ volumen, indice: actual, fuente }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actual, lista]);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = volumen;
    localStorage.setItem(AJUSTES, JSON.stringify({ volumen, indice: actual, fuente }));
  }, [volumen, actual]);


  // Cerrar el panel al hacer clic afuera
  useEffect(() => {
    if (!abierto) return;
    const f = (e: MouseEvent) => {
      if (caja.current && !caja.current.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener('mousedown', f);
    return () => document.removeEventListener('mousedown', f);
  }, [abierto]);

  function alternar() {
    const a = audio.current;
    if (!a || !lista.length) return;
    if (sonando) {
      a.pause();
      setSonando(false);
    } else {
      if (yt.sonando) yt.alternar();
      a.play().then(() => setSonando(true)).catch(() => setSonando(false));
    }
  }

  async function agregar(archivos: FileList | null) {
    if (!archivos?.length) return;
    const nuevas: Cancion[] = [...archivos]
      .filter((f) => f.type.startsWith('audio/') || /\.(mp3|m4a|ogg|wav|flac|aac|opus)$/i.test(f.name))
      .map((f) => ({ id: `${f.name}-${f.size}`, nombre: nombreLindo(f.name), orden: (f.webkitRelativePath || f.name), archivo: f }));
    await guardar(nuevas);
    const l = await leerTodas();
    setLista(l);
  }

  async function quitar() {
    audio.current?.pause();
    setSonando(false);
    await borrarTodas();
    setLista([]);
    setActual(0);
  }

  const cancion = lista[actual];
  const algoSuena = sonando || yt.sonando;
  return (
    <div className="musica" ref={caja}>
      <button className={`boton-musica ${algoSuena ? 'sonando' : ''}`} onClick={() => setAbierto(!abierto)} aria-label="Música" data-nombre="Música" aria-expanded={abierto}>
        <Icono nombre="musica" />
        <span className="nombre-menu">Música</span>
        {algoSuena && <span className="ondas" aria-hidden="true"><i /><i /><i /></span>}
      </button>
      {abierto && (
        <div className="panel-musica" role="dialog" aria-label="Música de fondo">
          <div className="fila" style={{ justifyContent: 'space-between' }}>
            <b>Música de fondo</b>
            {fuente === 'archivos' && <span className="suave chico">{lista.length ? `${actual + 1}/${lista.length}` : ''}</span>}
          </div>
          <div className="selector-fuente" role="tablist">
            <button role="tab" aria-selected={fuente === 'youtube'} onClick={() => setFuente('youtube')}>
              YouTube
            </button>
            <button role="tab" aria-selected={fuente === 'archivos'} onClick={() => setFuente('archivos')}>
              Mis archivos
            </button>
          </div>
          {fuente === 'youtube' ? (
            <SeccionYouTube yt={yt} />
          ) : (
          <>
          {lista.length ? (
            <>
              <div className="cancion-actual" title={cancion?.nombre}>
                {cancion?.nombre}
              </div>
              <div className="controles-musica">
                <button onClick={() => setActual((actual - 1 + lista.length) % lista.length)} aria-label="Anterior">
                  <Icono nombre="anterior" tam={18} />
                </button>
                <button className="principal" onClick={alternar} aria-label={sonando ? 'Pausa' : 'Reproducir'}>
                  <Icono nombre={sonando ? 'pausa' : 'play'} tam={20} grosor={2} />
                </button>
                <button onClick={() => setActual((actual + 1) % lista.length)} aria-label="Siguiente">
                  <Icono nombre="siguiente" tam={18} />
                </button>
              </div>
              <label className="volumen">
                <Icono nombre="volumen" tam={17} />
                <input type="range" min={0} max={1} step={0.01} value={volumen} onChange={(e) => setVolumen(+e.target.value)} aria-label="Volumen" />
              </label>
              <details className="lista-canciones">
                <summary className="chico suave">Ver la lista</summary>
                <ol>
                  {lista.map((c, i) => (
                    <li key={c.id}>
                      <button className={i === actual ? 'actual' : ''} onClick={() => setActual(i)}>
                        {c.nombre}
                      </button>
                    </li>
                  ))}
                </ol>
              </details>
            </>
          ) : (
            <p className="suave chico" style={{ margin: 0 }}>
              Elegí canciones de tu compu (mp3, m4a…). Quedan guardadas en este navegador y suenan bajito mientras estudiás.
            </p>
          )}
          <div className="fila" style={{ justifyContent: 'space-between' }}>
            <label className="boton chico" style={{ cursor: 'pointer' }}>
              <Icono nombre="mas" tam={15} /> Agregar canciones
              <input type="file" accept="audio/*" multiple hidden onChange={(e) => agregar(e.target.files)} />
            </label>
            {lista.length > 0 && (
              <button className="boton chico" onClick={quitar} title="Quitar todas las canciones guardadas">
                <Icono nombre="basura" tam={15} /> Quitar
              </button>
            )}
          </div>
          </>
          )}
        </div>
      )}
      <ReproductorFlotante yt={yt} />
    </div>
  );
}
