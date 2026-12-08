// Música desde YouTube con el reproductor oficial (IFrame API), con controles propios de la app.
// Usa las playlists de álbum que publica YouTube; también se puede pegar el link de cualquier playlist.
// El reproductor de YouTube tiene que quedar visible (mínimo 200×200, regla de YouTube):
// por eso aparece una tarjetita flotante abajo a la derecha mientras hay música.
import { useEffect, useRef, useState } from 'react';
import Icono from './Icono';

/** Álbumes predefinidos (playlists de álbum de YouTube). Para agregar otro: id de la playlist (list=...). */
export const ALBUMES = [
  { id: 'OLAK5uy_kEXvla-TA6hgdjALrM04oRCD0xay4xc54', nombre: 'SOUR', anio: 2021 },
  { id: 'OLAK5uy_ljHtsNFCPlBOyIr8tDcfxID3rVBzspISI', nombre: 'GUTS', anio: 2023 },
  { id: 'OLAK5uy_lPKGTTHxysVkd9AMbAqk8NjIbKIfjKTsQ', nombre: 'you seem pretty sad', anio: 2026 },
];
const TODOS = 'todos';
const AJUSTES = 'escuela-ajedrez.musica-youtube';

/* Tipos mínimos de la API de YouTube que usamos. */
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  nextVideo(): void;
  playVideoAt(i: number): void;
  previousVideo(): void;
  setVolume(v: number): void;
  unMute(): void;
  loadPlaylist(o: { list: string; listType: 'playlist'; index?: number }): void;
  cuePlaylist(o: { list: string; listType: 'playlist'; index?: number }): void;
  getPlaylist(): string[] | null;
  getPlaylistIndex(): number;
  getVideoData(): { title?: string } | undefined;
  destroy(): void;
}
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, o: object) => YTPlayer; PlayerState: Record<string, number> };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let cargaApi: Promise<void> | null = null;
function cargarApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  cargaApi ??= new Promise((ok) => {
    const previo = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previo?.();
      ok();
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
  });
  return cargaApi;
}

/** Saca el id de playlist de un link de YouTube (o lo devuelve si ya es un id). */
export function idDePlaylist(texto: string): string | null {
  const t = texto.trim();
  const m = t.match(/[?&]list=([\w-]+)/);
  if (m) return m[1];
  return /^[\w-]{12,}$/.test(t) ? t : null;
}

export interface EstadoYouTube {
  activo: boolean;
  sonando: boolean;
  album: string; // id de playlist o 'todos'
  titulo: string;
  pista: number;
  total: number;
  volumen: number;
  error: string | null;
  elegir(album: string): void;
  alternar(): void;
  siguiente(): void;
  anterior(): void;
  setVolumen(v: number): void;
  cerrar(): void;
  contenedor: React.RefObject<HTMLDivElement | null>;
}

export function useYouTube(alEmpezar?: () => void): EstadoYouTube {
  const g = JSON.parse(localStorage.getItem(AJUSTES) ?? '{}');
  const [activo, setActivo] = useState(false);
  const [sonando, setSonando] = useState(false);
  const [album, setAlbum] = useState<string>(g.album ?? TODOS);
  const [titulo, setTitulo] = useState('');
  const [pista, setPista] = useState(0);
  const [total, setTotal] = useState(0);
  const [volumen, setVol] = useState<number>(g.volumen ?? 15);
  const [error, setError] = useState<string | null>(null);
  const contenedor = useRef<HTMLDivElement | null>(null);
  const player = useRef<YTPlayer | null>(null);
  const listo = useRef(false);
  const pendiente = useRef<string | null>(null);
  // Con "todos", qué álbum está sonando ahora.
  const indiceAlbum = useRef(0);
  const estado = useRef({ album, volumen });
  estado.current = { album, volumen };

  useEffect(() => {
    localStorage.setItem(AJUSTES, JSON.stringify({ album, volumen }));
  }, [album, volumen]);

  const listaDe = (a: string) => (a === TODOS ? ALBUMES[indiceAlbum.current % ALBUMES.length].id : a);

  function esUltimo() {
    const p = player.current;
    return !!p && p.getPlaylistIndex() >= (p.getPlaylist()?.length ?? 1) - 1;
  }
  function volverAEmpezar() {
    if (estado.current.album === TODOS && ALBUMES.length > 1) {
      indiceAlbum.current++;
      rehacer(listaDe(TODOS));
    } else player.current?.playVideoAt(0);
  }
  // Cambiar de playlist con loadPlaylist es poco confiable (YouTube a veces carga la anterior),
  // así que para cambiar de álbum se arma un reproductor nuevo.
  function rehacer(lista: string) {
    player.current?.destroy();
    player.current = null;
    listo.current = false;
    crear(lista);
  }

  function actualizarInfo() {
    const p = player.current;
    if (!p) return;
    setTitulo(p.getVideoData()?.title ?? '');
    setPista(p.getPlaylistIndex() + 1);
    setTotal(p.getPlaylist()?.length ?? 0);
  }

  async function crear(lista: string) {
    await cargarApi();
    if (!contenedor.current || !window.YT) return;
    const div = document.createElement('div');
    contenedor.current.replaceChildren(div);
    player.current = new window.YT.Player(div, {
      host: 'https://www.youtube-nocookie.com',
      width: 200,
      height: 200,
      // La playlist se carga en onReady, cuando el reproductor ya está listo.
      playerVars: { playsinline: 1, rel: 0 },
      events: {
        onReady: () => {
          listo.current = true;
          const p = player.current!;
          p.setVolume(estado.current.volumen);
          // Si el navegador lo arrancó silenciado, el volumen no haría nada.
          if (estado.current.volumen > 0) p.unMute();
          p.loadPlaylist({ list: lista, listType: 'playlist', index: 0 });
        },
        onStateChange: (e: { data: number }) => {
          const p = player.current!;
          // 1 = sonando, 2 = pausa, 0 = terminó
          if (e.data === 1) {
            setSonando(true);
            setError(null);
            actualizarInfo();
          } else if (e.data === 2) setSonando(false);
          // Terminó el último tema: vuelve a empezar (o pasa al otro álbum con "Todos").
          // El loop lo hacemos acá: setLoop de YouTube hace que ignore el siguiente cambio de álbum.
          else if (e.data === 0 && esUltimo()) volverAEmpezar();
        },
        onError: (e: { data: number }) => {
          setError(e.data === 101 || e.data === 150 ? 'Este tema no se puede reproducir fuera de YouTube. Paso al siguiente.' : 'No se pudo reproducir. Probá otra vez.');
          if (esUltimo()) volverAEmpezar();
          else player.current?.nextVideo();
        },
      },
    });
  }

  function elegir(a: string) {
    setAlbum(a);
    indiceAlbum.current = 0;
    alEmpezar?.();
    pendiente.current = listaDe(a);
    // Si ya está el reproductor, se rehace con el álbum nuevo; si no, lo crea el efecto al montarse.
    if (activo) rehacer(pendiente.current);
    else setActivo(true);
  }

  function alternar() {
    if (!player.current || !listo.current) return elegir(album);
    if (sonando) player.current.pauseVideo();
    else {
      alEmpezar?.();
      player.current.playVideo();
    }
  }

  function cerrar() {
    player.current?.destroy();
    player.current = null;
    listo.current = false;
    setActivo(false);
    setSonando(false);
    setTitulo('');
  }

  useEffect(() => {
    if (activo && !player.current && pendiente.current) crear(pendiente.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo]);

  useEffect(() => () => player.current?.destroy(), []);

  return {
    activo,
    sonando,
    album,
    titulo,
    pista,
    total,
    volumen,
    error,
    elegir,
    alternar,
    siguiente: () => (esUltimo() ? volverAEmpezar() : player.current?.nextVideo()),
    anterior: () => player.current?.previousVideo(),
    setVolumen: (v: number) => {
      setVol(v);
      player.current?.setVolume(v);
      if (v > 0) player.current?.unMute();
    },
    cerrar,
    contenedor,
  };
}

/** Controles dentro del panel de música. */
export function SeccionYouTube({ yt }: { yt: EstadoYouTube }) {
  const [link, setLink] = useState('');
  const propio = yt.album !== TODOS && !ALBUMES.some((a) => a.id === yt.album);
  return (
    <>
      <div className="albumes">
        <button className={yt.album === TODOS ? 'elegido' : ''} onClick={() => yt.elegir(TODOS)}>
          Todos
        </button>
        {ALBUMES.map((a) => (
          <button key={a.id} className={yt.album === a.id ? 'elegido' : ''} onClick={() => yt.elegir(a.id)}>
            {a.nombre}
          </button>
        ))}
        {propio && <button className="elegido">Tu playlist</button>}
      </div>
      {yt.activo && (
        <div className="cancion-actual" title={yt.titulo}>
          {yt.titulo || 'Cargando…'}
          {yt.total > 0 && <span className="suave chico"> · {yt.pista}/{yt.total}</span>}
        </div>
      )}
      <div className="controles-musica">
        <span className="loop-fijo" aria-hidden="true" />
        <button onClick={yt.anterior} aria-label="Anterior" disabled={!yt.activo}>
          <Icono nombre="anterior" tam={18} />
        </button>
        <button className="principal" onClick={yt.alternar} aria-label={yt.sonando ? 'Pausa' : 'Reproducir'}>
          <Icono nombre={yt.sonando ? 'pausa' : 'play'} tam={20} grosor={2} />
        </button>
        <button onClick={yt.siguiente} aria-label="Siguiente" disabled={!yt.activo}>
          <Icono nombre="siguiente" tam={18} />
        </button>
        <span className="loop-fijo" title="Se repite en loop">
          <Icono nombre="repaso" tam={16} />
        </span>
      </div>
      <label className="volumen">
        <Icono nombre="volumen" tam={17} />
        <input type="range" min={0} max={100} step={1} value={yt.volumen} onChange={(e) => yt.setVolumen(+e.target.value)} aria-label="Volumen" />
      </label>
      {yt.error && <p className="chico" style={{ margin: 0, color: 'var(--mal)' }}>{yt.error}</p>}
      <form
        className="link-playlist"
        onSubmit={(e) => {
          e.preventDefault();
          const id = idDePlaylist(link);
          if (id) {
            yt.elegir(id);
            setLink('');
          }
        }}
      >
        <input type="text" value={link} onChange={(e) => setLink(e.target.value)} placeholder="O pegá el link de una playlist" aria-label="Link de una playlist de YouTube" />
        <button className="boton chico" disabled={!idDePlaylist(link)}>
          Poner
        </button>
      </form>
    </>
  );
}

/** Tarjetita flotante con el video (tiene que estar visible mientras suena). */
const POSICION = 'escuela-ajedrez.musica-posicion';

export function ReproductorFlotante({ yt }: { yt: EstadoYouTube }) {
  // Posición elegida arrastrando (null = abajo a la derecha). Se guarda para la próxima.
  const [pos, setPos] = useState<{ x: number; y: number } | null>(() => JSON.parse(localStorage.getItem(POSICION) ?? 'null'));
  const [arrastrando, setArrastrando] = useState(false);
  const caja = useRef<HTMLDivElement>(null);

  // Si la ventana se achica, que no quede afuera.
  useEffect(() => {
    const f = () => setPos((q) => (q ? acomodar(q.x, q.y) : q));
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);

  function acomodar(x: number, y: number) {
    const r = caja.current?.getBoundingClientRect();
    const w = r?.width ?? 230;
    const h = r?.height ?? 320;
    return { x: Math.min(Math.max(8, x), window.innerWidth - w - 8), y: Math.min(Math.max(8, y), window.innerHeight - h - 8) };
  }

  function empezarArrastre(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest('button, input')) return;
    const r = caja.current!.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    setArrastrando(true);
    const mover = (ev: PointerEvent) => setPos(acomodar(ev.clientX - dx, ev.clientY - dy));
    const soltar = () => {
      setArrastrando(false);
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerup', soltar);
      setPos((q) => {
        localStorage.setItem(POSICION, JSON.stringify(q));
        return q;
      });
    };
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', soltar);
  }

  if (!yt.activo) return null;
  return (
    <div
      ref={caja}
      className={`reproductor-flotante ${arrastrando ? 'arrastrando' : ''}`}
      role="region"
      aria-label="Reproductor de YouTube"
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
    >
      <div className="flotante-agarre" onPointerDown={empezarArrastre} title="Arrastrá para moverlo">
        <span className="puntos-agarre" aria-hidden="true" />
        <span className="flotante-titulo" title={yt.titulo}>
          {yt.titulo || 'Cargando…'}
          {yt.total > 0 && <small> · {yt.pista}/{yt.total}</small>}
        </span>
        <button className="flotante-cerrar" onClick={yt.cerrar} aria-label="Cerrar el reproductor" title="Cerrar (para la música)">
          <Icono nombre="cerrar" tam={14} />
        </button>
      </div>
      <div ref={yt.contenedor} className="video-yt" />
      <div className="flotante-controles">
        <button onClick={yt.anterior} aria-label="Anterior">
          <Icono nombre="anterior" tam={16} />
        </button>
        <button className="principal" onClick={yt.alternar} aria-label={yt.sonando ? 'Pausa' : 'Reproducir'}>
          <Icono nombre={yt.sonando ? 'pausa' : 'play'} tam={17} grosor={2} />
        </button>
        <button onClick={yt.siguiente} aria-label="Siguiente">
          <Icono nombre="siguiente" tam={16} />
        </button>
        <label className="flotante-volumen" title={`Volumen ${yt.volumen}%`}>
          <Icono nombre="volumen" tam={15} />
          <input type="range" min={0} max={100} step={1} value={yt.volumen} onChange={(e) => yt.setVolumen(+e.target.value)} aria-label="Volumen" />
        </label>
      </div>
    </div>
  );
}
