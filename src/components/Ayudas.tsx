// Ayudas para jugar (contra la máquina o entre dos personas): pistas por niveles, mejor jugada,
// deshacer limitados, aviso de errores graves y piezas en peligro marcadas.
import { useEffect, useState } from 'react';
import { calcularPista, piezasEnPeligro, type Pista } from '../chess/pistas';
import { figurita, type Color } from '../chess/util';
import { textoEval } from '../chess/engine';
import Icono from './Icono';

export interface ConfigAyudas {
  pistas: number; // pistas por partida (99 = sin límite)
  mejorJugada: boolean; // puede pedir que le muestren la jugada
  deshacer: number; // jugadas que puede deshacer (99 = sin límite)
  alerta: boolean; // avisa antes de que se concrete un error grave
  amenazas: boolean; // marca en rojo sus piezas en peligro
}

export const SIN_LIMITE = 99;

export const PRESETS: { id: string; nombre: string; texto: string; config: ConfigAyudas }[] = [
  { id: 'ninguna', nombre: 'Sin ayudas', texto: 'Partida normal.', config: { pistas: 0, mejorJugada: false, deshacer: 0, alerta: false, amenazas: false } },
  { id: 'poca', nombre: 'Un poco', texto: '3 pistas, 1 deshacer y aviso de errores graves.', config: { pistas: 3, mejorJugada: false, deshacer: 1, alerta: true, amenazas: false } },
  {
    id: 'media',
    nombre: 'Bastante',
    texto: '8 pistas, ver la mejor jugada, 3 deshacer, aviso de errores y piezas en peligro marcadas.',
    config: { pistas: 8, mejorJugada: true, deshacer: 3, alerta: true, amenazas: true },
  },
  { id: 'mucha', nombre: 'Todas', texto: 'Todo sin límite: ideal para aprender.', config: { pistas: SIN_LIMITE, mejorJugada: true, deshacer: SIN_LIMITE, alerta: true, amenazas: true } },
];

export function presetDe(c: ConfigAyudas): string {
  return PRESETS.find((p) => JSON.stringify(p.config) === JSON.stringify(c))?.id ?? 'personal';
}

const n = (x: number) => (x >= SIN_LIMITE ? '∞' : String(x));

/** Selector de ayudas: presets + ajuste fino. */
export function SelectorAyudas({ valor, alCambiar }: { valor: ConfigAyudas; alCambiar: (c: ConfigAyudas) => void }) {
  const [abierto, setAbierto] = useState(false);
  const actual = presetDe(valor);
  const set = (k: keyof ConfigAyudas, v: number | boolean) => alCambiar({ ...valor, [k]: v });
  return (
    <div className="columna" style={{ gap: 8 }}>
      <div className="fila" style={{ gap: 6 }}>
        {PRESETS.map((p) => (
          <button key={p.id} className={`boton chico ${actual === p.id ? 'primario' : ''}`} title={p.texto} onClick={() => alCambiar(p.config)}>
            {p.nombre}
          </button>
        ))}
        <button className={`boton chico ${actual === 'personal' ? 'primario' : ''}`} onClick={() => setAbierto(!abierto)}>
          A medida
        </button>
      </div>
      <div className="suave chico">{PRESETS.find((p) => p.id === actual)?.texto ?? 'Configuración a medida.'}</div>
      {abierto && (
        <div className="columna chico" style={{ gap: 6, padding: '8px 10px', background: 'var(--panel-2)', borderRadius: 8 }}>
          <label className="fila">
            Pistas por partida:
            <select value={valor.pistas} onChange={(e) => set('pistas', +e.target.value)}>
              {[0, 1, 3, 5, 8, 12, 20, SIN_LIMITE].map((x) => (
                <option key={x} value={x}>
                  {n(x)}
                </option>
              ))}
            </select>
          </label>
          <label className="fila">
            Deshacer:
            <select value={valor.deshacer} onChange={(e) => set('deshacer', +e.target.value)}>
              {[0, 1, 2, 3, 5, 10, SIN_LIMITE].map((x) => (
                <option key={x} value={x}>
                  {n(x)}
                </option>
              ))}
            </select>
          </label>
          <label className="fila">
            <input type="checkbox" checked={valor.mejorJugada} onChange={(e) => set('mejorJugada', e.target.checked)} /> Puede ver la mejor jugada (gasta una
            pista)
          </label>
          <label className="fila">
            <input type="checkbox" checked={valor.alerta} onChange={(e) => set('alerta', e.target.checked)} /> Aviso antes de un error grave
          </label>
          <label className="fila">
            <input type="checkbox" checked={valor.amenazas} onChange={(e) => set('amenazas', e.target.checked)} /> Marcar sus piezas en peligro
          </label>
        </div>
      )}
    </div>
  );
}

export interface EstadoAyudas {
  config: ConfigAyudas;
  pista: Pista | null;
  nivel: number; // 0 nada, 1 idea, 2 pieza, 3 jugada
  cargando: boolean;
  pistasUsadas: number;
  deshacerUsados: number;
  pedirPista: () => void;
  verJugada: () => void;
  puedeDeshacer: boolean;
  usarDeshacer: () => void;
  formas: string[];
  resaltar: Record<string, string>;
  reiniciar: () => void;
}

/** Estado de las ayudas de un jugador. `activo` = es su turno y la partida está en curso. */
export function useAyudas(fen: string, color: Color, activo: boolean, config: ConfigAyudas): EstadoAyudas {
  const [pista, setPista] = useState<Pista | null>(null);
  const [nivel, setNivel] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [pistasUsadas, setPistasUsadas] = useState(0);
  const [deshacerUsados, setDeshacerUsados] = useState(0);

  useEffect(() => {
    setPista(null);
    setNivel(0);
  }, [fen]);

  async function cargar(): Promise<Pista | null> {
    if (pista) return pista;
    setCargando(true);
    const p = await calcularPista(fen);
    setCargando(false);
    setPista(p);
    return p;
  }

  function pedirPista() {
    if (!activo || cargando) return;
    if (nivel === 0) {
      if (pistasUsadas >= config.pistas) return;
      setPistasUsadas((x) => x + 1);
      cargar().then((p) => p && setNivel(1));
    } else if (nivel === 1) setNivel(2);
    else if (nivel === 2 && config.mejorJugada) setNivel(3);
  }

  function verJugada() {
    if (!activo || cargando || !config.mejorJugada) return;
    if (nivel === 0) {
      if (pistasUsadas >= config.pistas) return;
      setPistasUsadas((x) => x + 1);
    }
    cargar().then((p) => p && setNivel(3));
  }

  const resaltar: Record<string, string> = {};
  if (activo && config.amenazas) for (const s of piezasEnPeligro(fen, color === 'white' ? 'w' : 'b')) resaltar[s] = 'peligro';
  if (activo && pista && nivel >= 2) resaltar[pista.pieza] = 'pista';

  return {
    config,
    pista,
    nivel,
    cargando,
    pistasUsadas,
    deshacerUsados,
    pedirPista,
    verJugada,
    puedeDeshacer: deshacerUsados < config.deshacer,
    usarDeshacer: () => setDeshacerUsados((x) => x + 1),
    formas: activo && pista && nivel >= 3 ? ['B' + pista.jugada.slice(0, 4)] : [],
    resaltar,
    reiniciar: () => {
      setPistasUsadas(0);
      setDeshacerUsados(0);
      setPista(null);
      setNivel(0);
    },
  };
}

/** Botones y texto de las ayudas de un jugador. */
export function PanelAyudas({ a, activo, nombre }: { a: EstadoAyudas; activo: boolean; nombre?: string }) {
  const c = a.config;
  if (!c.pistas && !c.deshacer && !c.alerta && !c.amenazas) return null;
  const quedan = c.pistas >= SIN_LIMITE ? '∞' : String(Math.max(0, c.pistas - a.pistasUsadas));
  const sinPistas = a.nivel === 0 && a.pistasUsadas >= c.pistas;
  return (
    <div className="ayudas">
      <div className="fila" style={{ justifyContent: 'space-between' }}>
        <b className="chico"><Icono nombre="pista" tam={15} /> Ayudas{nombre ? ` de ${nombre}` : ''}</b>
        <span className="suave chico">
          {c.pistas > 0 && `Pistas: ${quedan}`}
          {c.deshacer > 0 && ` · Deshacer: ${c.deshacer >= SIN_LIMITE ? '∞' : Math.max(0, c.deshacer - a.deshacerUsados)}`}
        </span>
      </div>
      {activo && a.pista && a.nivel >= 1 && (
        <div className="pista-texto">
          <div>{a.pista.idea}</div>
          {a.nivel >= 2 && <div className="suave chico">La pieza para mover está marcada en azul.</div>}
          {a.nivel >= 3 && (
            <div className="chico">
              Mejor jugada: <b>{figurita(a.pista.san)}</b> ({textoEval(a.pista.eval)}). Antes de jugarla, entendé por qué.
            </div>
          )}
        </div>
      )}
      {activo && c.pistas > 0 && (
        <div className="fila" style={{ gap: 6 }}>
          {a.nivel < 2 && (
            <button className="boton chico" onClick={a.pedirPista} disabled={a.cargando || sinPistas}>
              {a.cargando ? 'Pensando…' : a.nivel === 0 ? 'Pista' : '¿Qué pieza?'}
            </button>
          )}
          {c.mejorJugada && a.nivel < 3 && (
            <button className="boton chico" onClick={a.verJugada} disabled={a.cargando || sinPistas}>
              <Icono nombre="objetivo" tam={15} /> Ver la mejor jugada
            </button>
          )}
        </div>
      )}
      {activo && c.amenazas && Object.values(a.resaltar).includes('peligro') && (
        <div className="chico" style={{ color: 'var(--mal)' }}>
          Ojo: hay piezas tuyas en peligro (marcadas en rojo).
        </div>
      )}
    </div>
  );
}
