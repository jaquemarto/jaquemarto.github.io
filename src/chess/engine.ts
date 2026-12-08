// Envoltorio de Stockfish 19 (versión "lite single", corre en un Web Worker, sin servidor).
// Uso: const r = await motor().analizar(fen, { profundidad: 14 });
// Las evaluaciones se devuelven SIEMPRE desde el punto de vista de las blancas.

export interface LineaMotor {
  multipv: number;
  profundidad: number;
  cp?: number; // centipeones (100 = un peón) desde el punto de vista de las blancas
  mate?: number; // mate en N (positivo = ganan blancas)
  pv: string[]; // jugadas en formato UCI
}

export interface ResultadoMotor {
  mejor: string; // jugada UCI
  lineas: LineaMotor[];
}

export interface OpcionesAnalisis {
  profundidad?: number;
  tiempoMs?: number;
  nodos?: number;
  multipv?: number;
  /** Opciones UCI a fijar antes de buscar (p. ej. nivel limitado). */
  opciones?: Record<string, string | number | boolean>;
  /** Se llama con cada actualización (para análisis en vivo). */
  alActualizar?: (lineas: LineaMotor[]) => void;
}

const RUTA_MOTOR = 'engine/stockfish-19-lite-single.js';

class Motor {
  private worker: Worker;
  private oyentes: ((l: string) => void)[] = [];
  private listo: Promise<void>;
  private cola: Promise<unknown> = Promise.resolve();
  private trabajando = false;
  private opcionesActuales: Record<string, string> = {};

  constructor() {
    this.worker = new Worker(new URL(RUTA_MOTOR, document.baseURI).href);
    this.worker.onmessage = (e) => {
      const linea = typeof e.data === 'string' ? e.data : String(e.data);
      for (const o of this.oyentes.slice()) o(linea);
    };
    this.worker.onerror = (e) => console.error('Stockfish: error en el worker', e.message);
    this.listo = (async () => {
      await this.enviarYEsperar('uci', (l) => l === 'uciok');
      this.enviar('setoption name Hash value 32');
      await this.enviarYEsperar('isready', (l) => l === 'readyok');
    })();
  }

  private enviar(cmd: string) {
    this.worker.postMessage(cmd);
  }

  private enviarYEsperar(cmd: string, fin: (l: string) => boolean, alLinea?: (l: string) => void): Promise<string> {
    return new Promise((resolve) => {
      const oyente = (l: string) => {
        alLinea?.(l);
        if (fin(l)) {
          this.oyentes = this.oyentes.filter((o) => o !== oyente);
          resolve(l);
        }
      };
      this.oyentes.push(oyente);
      this.enviar(cmd);
    });
  }

  /** Interrumpe la búsqueda en curso (la promesa de esa búsqueda resuelve con lo que tenga). */
  detener() {
    if (this.trabajando) this.enviar('stop');
  }

  nuevaPartida() {
    this.cola = this.cola.then(async () => {
      await this.listo;
      this.enviar('ucinewgame');
      await this.enviarYEsperar('isready', (l) => l === 'readyok');
    });
    return this.cola;
  }

  /** Analiza una posición. Las búsquedas se encolan: nunca se pisan entre sí. */
  analizar(fen: string, op: OpcionesAnalisis = {}): Promise<ResultadoMotor> {
    const tarea = this.cola.then(() => this.buscar(fen, op));
    this.cola = tarea.catch(() => undefined);
    return tarea;
  }

  private async buscar(fen: string, op: OpcionesAnalisis): Promise<ResultadoMotor> {
    await this.listo;
    const multipv = op.multipv ?? 1;
    const opciones: Record<string, string> = {
      MultiPV: String(multipv),
      UCI_LimitStrength: 'false',
    };
    for (const [k, v] of Object.entries(op.opciones ?? {})) opciones[k] = String(v);
    let cambio = false;
    for (const [k, v] of Object.entries(opciones)) {
      if (this.opcionesActuales[k] !== v) {
        this.enviar(`setoption name ${k} value ${v}`);
        this.opcionesActuales[k] = v;
        cambio = true;
      }
    }
    if (cambio) await this.enviarYEsperar('isready', (l) => l === 'readyok');

    const blancasMueven = fen.split(' ')[1] !== 'b';
    const lineas = new Map<number, LineaMotor>();
    let ultimoAviso = 0;
    this.enviar(`position fen ${fen}`);
    let go = 'go';
    if (op.profundidad) go += ` depth ${op.profundidad}`;
    if (op.tiempoMs) go += ` movetime ${op.tiempoMs}`;
    if (op.nodos) go += ` nodes ${op.nodos}`;
    if (go === 'go') go += ' depth 14';
    this.trabajando = true;
    const fin = await this.enviarYEsperar(go, (l) => l.startsWith('bestmove'), (l) => {
      if (!l.startsWith('info') || !l.includes(' pv ')) return;
      if (l.includes('lowerbound') || l.includes('upperbound')) return;
      const t = l.split(' ');
      const linea: LineaMotor = { multipv: 1, profundidad: 0, pv: [] };
      for (let i = 0; i < t.length; i++) {
        if (t[i] === 'multipv') linea.multipv = +t[i + 1];
        else if (t[i] === 'depth') linea.profundidad = +t[i + 1];
        else if (t[i] === 'score') {
          const valor = +t[i + 2] * (blancasMueven ? 1 : -1);
          if (t[i + 1] === 'cp') linea.cp = valor;
          else linea.mate = valor;
        } else if (t[i] === 'pv') {
          linea.pv = t.slice(i + 1);
          break;
        }
      }
      lineas.set(linea.multipv, linea);
      if (op.alActualizar && Date.now() - ultimoAviso > 120) {
        ultimoAviso = Date.now();
        op.alActualizar([...lineas.values()].sort((a, b) => a.multipv - b.multipv));
      }
    });
    this.trabajando = false;
    const res = [...lineas.values()].sort((a, b) => a.multipv - b.multipv);
    op.alActualizar?.(res);
    return { mejor: fin.split(' ')[1], lineas: res };
  }
}

let motorPrincipal: Motor | null = null;
let motorAnalisis: Motor | null = null;

/** Motor para jugar, finales y ejercicios. */
export function motor(): Motor {
  return (motorPrincipal ??= new Motor());
}

/** Segundo motor para el análisis en vivo (así no frena al que juega). */
export function motorDeAnalisis(): Motor {
  return (motorAnalisis ??= new Motor());
}

/** Evaluación en texto: "+1.3", "−0.5", "M3", "−M2". */
export function textoEval(l?: { cp?: number; mate?: number }): string {
  if (!l) return '…';
  if (l.mate !== undefined && Math.abs(l.mate) < 1) return l.mate > 0 ? '1-0' : '0-1'; // ya es mate
  if (l.mate !== undefined) return (l.mate < 0 ? '−M' : 'M') + Math.abs(l.mate);
  const v = (l.cp ?? 0) / 100;
  return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
}

/** Probabilidad de ganar (−1 a 1) desde el punto de vista de las blancas, fórmula de Lichess. */
export function chancesGanar(l?: { cp?: number; mate?: number }): number {
  if (!l) return 0;
  if (l.mate !== undefined) return l.mate > 0 ? 1 : -1;
  const cp = Math.max(-1000, Math.min(1000, l.cp ?? 0));
  return 2 / (1 + Math.exp(-0.00368208 * cp)) - 1;
}

/** Valor numérico para ordenar (mate = ±10000). */
export function valorCp(l?: { cp?: number; mate?: number }): number {
  if (!l) return 0;
  if (l.mate !== undefined) return l.mate > 0 ? 10000 - l.mate : -10000 - l.mate;
  return l.cp ?? 0;
}

export type { Motor };
