// Ajustes: estilo de la app, tablero, piezas, opciones y copia de seguridad del progreso.
import { useEffect, useRef, useState } from 'react';
import { cambiarProgreso, exportarProgreso, importarProgreso, borrarProgreso, useProgreso, type Ajustes as TipoAjustes } from '../store/progreso';
import { PIEZAS, PROPIOS, TABLEROS, buscarTablero, cargarPiezasExtra, urlPieza, urlPiezaExtra, urlTablero, type JuegoExtra } from '../chess/skins';
import { Sticker } from '../components/Adornos';
import Icono from '../components/Icono';
import { SeccionCuenta } from '../components/Cuenta';
import Tablero from '../chess/Board';
import { Chess } from 'chess.js';

const INICIO = new Chess().fen();

function cambiar(f: (a: TipoAjustes) => void) {
  cambiarProgreso((p) => f(p.ajustes));
}

const ESTILOS = [
  { id: 'clasico', nombre: 'Clásico', texto: 'Tablero verde con piezas Monarquía.', tablero: 'verde', piezas: 'x:monarchy', colores: ['#f4efe6', '#8a4f1d', '#739552'] },
  { id: 'rosa', nombre: 'Rosa', texto: 'Rosa empolvado, suave y prolijo, con detalles de moños y corazones.', tablero: 'rosa', piezas: 'rosa', colores: ['#fbf3f5', '#c0668a', '#dfa8bc'] },
  {
    id: 'olivia',
    nombre: 'Violeta ✦',
    texto: 'Inspirado en la onda de Olivia Rodrigo: violeta, lila, mariposas, estrellas y brillitos dibujados a mano.',
    tablero: 'lila-brillos',
    piezas: 'lila',
    colores: ['#f6f2fc', '#7a4cc8', '#9479cf'],
  },
  {
    id: 'vangogh',
    nombre: 'Van Gogh',
    texto: 'Pinceladas, girasoles y remolinos. En modo claro es trigo y almendro; en oscuro, la noche estrellada.',
    tablero: 'noche-estrellada',
    piezas: 'x:vangogh',
    colores: ['#f6efdc', '#24478c', '#f1c232'],
  },
] as const;

export default function Ajustes() {
  const p = useProgreso();
  const a = p.ajustes;
  const archivo = useRef<HTMLInputElement>(null);
  const [mensaje, setMensaje] = useState('');
  const fondoPiezas = urlTablero(buscarTablero(a.tablero), 2);
  const [extras, setExtras] = useState<JuegoExtra[]>([]);
  // Tablero de prueba: muestra las piezas elegidas y se puede mover para verlas en juego.
  const [fenPrueba, setFenPrueba] = useState(INICIO);
  const [revPrueba, setRevPrueba] = useState(0);
  function moverPrueba(desde: string, hasta: string, corona?: string) {
    const j = new Chess(fenPrueba);
    try {
      j.move({ from: desde, to: hasta, promotion: corona ?? 'q' });
      setFenPrueba(j.fen());
    } catch {
      setRevPrueba((r) => r + 1);
    }
  }
  useEffect(() => {
    cargarPiezasExtra().then(setExtras);
  }, []);

  function exportar() {
    const blob = new Blob([exportarProgreso()], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `progreso-ajedrez-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  async function importar(f: File) {
    try {
      importarProgreso(await f.text());
      setMensaje('Progreso importado.');
    } catch (e) {
      setMensaje('No pude leer ese archivo: ' + (e as Error).message);
    }
  }

  const nombreTablero = TABLEROS.find((t) => t.id === a.tablero)?.nombre ?? a.tablero;
  const nombrePiezas = a.piezas.startsWith('x:') ? extras.find((x) => 'x:' + x.id === a.piezas)?.nombre ?? '…' : PIEZAS.find((x) => x.id === a.piezas)?.nombre ?? a.piezas;
  const interruptor = (texto: string, valor: boolean, poner: (v: boolean) => void, detalle?: string) => (
    <label className="fila-ajuste">
      <span>
        {texto}
        {detalle && <small>{detalle}</small>}
      </span>
      <span className="interruptor">
        <input type="checkbox" checked={valor} onChange={(e) => poner(e.target.checked)} />
        <span aria-hidden="true" />
      </span>
    </label>
  );

  return (
    <div className="pagina-flujo">
      <header className="cabecera-flujo">
        <h1>Ajustes</h1>
        <p>Cómo se ve la app, cómo se juega y tu progreso.</p>
      </header>

      <div className="grupos-flujo">
        <section className="grupo-flujo">
          <header>
            <h2>Estilo</h2>
          </header>
          <div className="estilos">
            {ESTILOS.map((e) => (
              <button
                key={e.id}
                className={`muestra ${a.estilo === e.id ? 'elegida' : ''}`}
                style={{ textAlign: 'left', padding: 14 }}
                onClick={() =>
                  cambiar((x) => {
                    x.estilo = e.id;
                    x.tablero = e.tablero;
                    x.piezas = e.piezas;
                  })
                }
              >
                <div className="fila" style={{ gap: 6, marginBottom: 10 }}>
                  {e.colores.map((c) => (
                    <span key={c} style={{ width: 24, height: 24, borderRadius: 8, background: c, border: '1px solid rgba(0,0,0,0.08)' }} />
                  ))}
                  {e.id === 'rosa' && <Sticker nombre="mono" tam={26} estilo={{ color: '#c0668a' }} relleno="#ffe1eb" />}
                  {e.id === 'olivia' && <Sticker nombre="mariposa" tam={28} estilo={{ color: '#6c3fc0' }} relleno="#e9dcff" />}
                  {e.id === 'vangogh' && <Sticker nombre="girasol" tam={28} estilo={{ color: '#24478c' }} relleno="#f8dc6a" />}
                </div>
                <b>{e.nombre}</b>
                <div className="suave chico">{e.texto}</div>
              </button>
            ))}
          </div>
          <div className="fila-ajuste">
            <span>Modo</span>
            <div className="segmentado" role="tablist" aria-label="Modo claro u oscuro" style={{ minWidth: 300 }}>
              {(['auto', 'claro', 'oscuro'] as const).map((t) => (
                <button key={t} role="tab" aria-selected={a.tema === t} onClick={() => cambiar((x) => void (x.tema = t))}>
                  {{ auto: 'Automático', claro: 'Claro', oscuro: 'Oscuro' }[t]}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grupo-flujo grupo-ancho">
          <header>
            <h2>Tablero y piezas</h2>
          </header>
          <div className="skins-con-prueba">
          <aside className="skins-prueba">
            <Tablero fen={fenPrueba} mueve="both" alMover={moverPrueba} rev={revPrueba} />
            <div className="fila" style={{ justifyContent: 'space-between', gap: 8, marginTop: 8 }}>
              <span className="suave chico">Probá las piezas moviéndolas.</span>
              <button className="boton" onClick={() => { setFenPrueba(INICIO); setRevPrueba((r) => r + 1); }}>
                Reiniciar
              </button>
            </div>
          </aside>
          <div className="skins-listas">
          <div className="selector-skin">
            <div className="selector-cabeza">
              Tablero <small>{nombreTablero}</small>
            </div>
            <div className="muestras">
              {TABLEROS.map((t) => (
                <button key={t.id} className={`muestra ${a.tablero === t.id ? 'elegida' : ''}`} onClick={() => cambiar((x) => void (x.tablero = t.id))}>
                  <div className="mini" style={{ backgroundImage: urlTablero(t, 4) }} />
                  {t.nombre}
                </button>
              ))}
            </div>
          </div>
          <div className="selector-skin">
            <div className="selector-cabeza">
              Piezas <small>{nombrePiezas}</small>
            </div>
            <div className="muestras">
              {PIEZAS.map((x) => (
                <button key={x.id} className={`muestra ${a.piezas === x.id ? 'elegida' : ''}`} onClick={() => cambiar((y) => void (y.piezas = x.id))}>
                  <div className="mini" style={{ backgroundImage: fondoPiezas }}>
                    {['wking', 'bqueen', 'bknight', 'wpawn'].map((k, i) => (
                      <span key={k} className="pieza-img" style={{ backgroundImage: urlPieza(x, k), left: `${(i % 2) * 50}%`, top: `${Math.floor(i / 2) * 50}%` }} />
                    ))}
                  </div>
                  {x.nombre}
                </button>
              ))}
              {extras.map((x) => (
                <button key={x.id} className={`muestra ${a.piezas === 'x:' + x.id ? 'elegida' : ''}`} onClick={() => cambiar((y) => void (y.piezas = 'x:' + x.id))} title={`${x.autor} · ${x.licencia}`}>
                  <div className="mini" style={{ backgroundImage: fondoPiezas }}>
                    {['wking', 'bqueen', 'bknight', 'wpawn'].map((k, i) => (
                      <span key={k} className="pieza-img" style={{ backgroundImage: urlPiezaExtra(x.id, k), left: `${(i % 2) * 50}%`, top: `${Math.floor(i / 2) * 50}%` }} />
                    ))}
                  </div>
                  {x.nombre}
                </button>
              ))}
            </div>
          </div>
          </div>
          </div>
          {interruptor('Coordenadas', a.coordenadas, (v) => cambiar((x) => void (x.coordenadas = v)), 'Las letras a–h y los números 1–8 en el borde.')}
          {interruptor('Marcar el jaque', a.marcarJaque, (v) => cambiar((x) => void (x.marcarJaque = v)), 'Pinta la casilla del rey cuando está en jaque.')}
          {interruptor('Sonidos', a.sonido, (v) => cambiar((x) => void (x.sonido = v)))}
          <p className="suave chico" style={{ margin: '8px 12px 4px' }}>
            Tip: con clic derecho pintás casillas y, arrastrando, dibujás flechas (Shift: roja, Alt: azul). Un clic normal las borra.
          </p>
        </section>

        <SeccionCuenta />

        <section className="grupo-flujo">
          <header>
            <h2>Vos</h2>
          </header>
          <label className="fila-ajuste">
            <span>
              Tu nombre
              <small>Para el saludo de la pantalla Hoy.</small>
            </span>
            <input type="text" value={a.nombre ?? ''} maxLength={24} placeholder="Opcional" onChange={(e) => cambiar((x) => void (x.nombre = e.target.value))} />
          </label>
          <label className="fila-ajuste">
            <span>
              Tiempo por día
              <small>Arma el plan de Hoy según cuánto tiempo tenés.</small>
            </span>
            <select value={a.minutosDiarios} onChange={(e) => cambiar((x) => void (x.minutosDiarios = +e.target.value))}>
              {[30, 60, 90, 120].map((m) => (
                <option key={m} value={m}>
                  {m} minutos
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="grupo-flujo">
          <header>
            <div>
              <h2>Tu progreso</h2>
              <p>Se guarda en este navegador (y en tu cuenta, si entraste). Exportalo para tener una copia en un archivo.</p>
            </div>
          </header>
          <div className="fila" style={{ padding: '4px 12px 8px' }}>
            <button className="boton" onClick={exportar}>
              Exportar
            </button>
            <button className="boton" onClick={() => archivo.current?.click()}>
              Importar
            </button>
            <input ref={archivo} type="file" accept=".json,application/json" hidden onChange={(e) => e.target.files?.[0] && importar(e.target.files[0])} />
            <button
              className="boton peligro"
              style={{ marginLeft: 'auto' }}
              onClick={() => {
                if (confirm('¿Borrar TODO el progreso (lecciones, aperturas, puzzles, partidas)? No se puede deshacer.')) borrarProgreso();
              }}
            >
              Borrar todo
            </button>
          </div>
          {mensaje && <div className="aviso-caja info chico">{mensaje}</div>}
        </section>

        <details className="grupo-flujo creditos">
          <summary>
            <h2>Créditos</h2>
            <Icono nombre="derecha" tam={16} />
          </summary>
          <ul className="suave chico">
            <li>Motor: Stockfish 19 (GPLv3), versión web de nmrugg/stockfish.js.</li>
            <li>Tablero: chessground de Lichess (GPLv3). Reglas: chess.js (BSD-2).</li>
            <li>Puzzles y nombres de aperturas: bases públicas de Lichess (CC0).</li>
            <li>{PIEZAS[0].credito}. Las demás piezas propias son recoloreos o tipográficas.</li>
            {extras.length > PROPIOS.length && (
              <li>
                Piezas de Lichess (lichess-org/lila):{' '}
                {extras.filter((x) => !PROPIOS.some((p) => p.id === x.id)).map((x) => `${x.nombre} — ${x.autor} (${x.licencia})`).join('; ')}. Mono usa tonos adaptados para distinguir los bandos.{' '}
                <a href="piezas/CREDITOS.md">Créditos originales y enlaces a las licencias</a>.
              </li>
            )}
            <li>Piezas {PROPIOS.map((p) => p.nombre).join(', ')}: diseño original hecho para esta app con Google Flow.</li>
            <li>Estilo Van Gogh: homenaje a la obra de Vincent van Gogh (dominio público). Las pinceladas, tableros y stickers son dibujos propios generados para esta app.</li>
            <li>Tableros, stickers y contenido del curso: hechos para esta app. Las piezas y tableros de chess.com son de ellos y no se usan acá.</li>
          </ul>
        </details>
      </div>
    </div>
  );
}
