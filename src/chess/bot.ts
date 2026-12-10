// Niveles del rival (bot). Los niveles bajos usan Stockfish con "ruido" para que cometa
// errores humanos; los altos usan el límite de fuerza oficial de Stockfish (UCI_Elo).
// Los Elo son aproximados: sirven para ordenar la dificultad, no son un rating oficial.
import { Chess } from 'chess.js';
import { motor, valorCp } from './engine';

export interface Nivel {
  n: number;
  nombre: string;
  elo: string;
  descripcion: string;
  // Niveles con ruido:
  azar?: number; // probabilidad de jugar una jugada al azar
  profundidad?: number;
  temperatura?: number; // centipeones: más alto = elige peores jugadas más seguido
  // Niveles con límite oficial:
  uciElo?: number;
  tiempoMs?: number;
}

export const NIVELES: Nivel[] = [
  { n: 1, nombre: 'Peón', elo: '~250', descripcion: 'Juega casi al azar. Para probar las reglas.', azar: 0.6, profundidad: 1, temperatura: 600 },
  { n: 2, nombre: 'Aprendiz', elo: '~450', descripcion: 'Deja piezas colgadas seguido.', azar: 0.35, profundidad: 2, temperatura: 320 },
  { n: 3, nombre: 'Novato', elo: '~650', descripcion: 'Ve amenazas de una jugada, a veces.', azar: 0.2, profundidad: 3, temperatura: 180 },
  { n: 4, nombre: 'Club de barrio', elo: '~850', descripcion: 'Castiga piezas colgadas, pero se equivoca.', azar: 0.1, profundidad: 5, temperatura: 110 },
  { n: 5, nombre: 'Aficionado', elo: '~1050', descripcion: 'Táctica simple. Errores de cálculo.', azar: 0.05, profundidad: 7, temperatura: 65 },
  { n: 6, nombre: 'Jugador de club', elo: '~1350', descripcion: 'Límite oficial de Stockfish.', uciElo: 1350, tiempoMs: 400 },
  { n: 7, nombre: 'Intermedio', elo: '~1500', descripcion: 'Pocos regalos.', uciElo: 1500, tiempoMs: 450 },
  { n: 8, nombre: 'Fuerte', elo: '~1700', descripcion: 'Aprovecha casi todo error táctico.', uciElo: 1700, tiempoMs: 500 },
  { n: 9, nombre: 'Experto', elo: '~1900', descripcion: 'Buen juego posicional.', uciElo: 1900, tiempoMs: 600 },
  { n: 10, nombre: 'Candidato', elo: '~2100', descripcion: 'Juega como un muy buen jugador de club.', uciElo: 2100, tiempoMs: 700 },
  { n: 11, nombre: 'Maestro', elo: '~2400', descripcion: 'Muy difícil.', uciElo: 2400, tiempoMs: 800 },
  { n: 12, nombre: 'Stockfish', elo: '3000+', descripcion: 'Fuerza completa. Imposible para humanos.', tiempoMs: 1000 },
];

/**
 * Devuelve la jugada (UCI) del bot para un nivel, con un ritmo parejo: aunque el motor
 * encuentre la jugada al instante (jugada única, mate a la vista, final con pocas piezas),
 * espera un tiempo mínimo para que no conteste "de golpe".
 */
export async function jugadaBot(fen: string, nivel: Nivel): Promise<string> {
  // Entre 0,7 y 1,2 s según el nivel, con un poco de variación para que no sea mecánico.
  return ritmo(nivel, calcularJugada(fen, nivel));
}

/** Espera lo que falte para que la respuesta del bot no llegue "de golpe". */
async function ritmo<T>(nivel: Nivel, calculo: Promise<T>): Promise<T> {
  const inicio = performance.now();
  const x = await calculo;
  const minimo = Math.min(1200, Math.max(700, nivel.tiempoMs ?? 700)) + Math.random() * 350;
  const falta = minimo - (performance.now() - inicio);
  if (falta > 0) await new Promise((r) => setTimeout(r, falta));
  return x;
}

/**
 * Para ejercicios de defensa ("hacé tablas"): el bot juega como alguien que intenta ganar.
 * En una posición de tablas el motor ve todas las jugadas iguales y suele mover una pieza de
 * un lado al otro, así que el alumno nunca practica la defensa. Acá, entre las jugadas que no
 * empeoran la posición, el bot prefiere avanzar un peón (en la Philidor, por ejemplo, empuja
 * el peón a la sexta y obliga a pasar a los jaques desde atrás).
 */
export async function jugadaQuePresiona(fen: string, nivel: Nivel): Promise<string> {
  return ritmo(nivel, (async () => {
    const c = new Chess(fen);
    const legales = c.moves({ verbose: true });
    if (legales.length === 1) return legales[0].lan;
    const m = motor();
    const r = await m.analizar(fen, { profundidad: 14 });
    const lado = fen.split(' ')[1] === 'b' ? -1 : 1;
    const mejor = lado * valorCp(r.lineas[0]);
    // Si hay mate o una ventaja clara, juega lo mejor: no hace falta "presionar".
    if (mejor > 300) return r.mejor;
    // Avances de peón, primero el más adelantado. Se juega el primero que no empeore la posición.
    const avances = legales
      .filter((l) => l.piece === 'p')
      .sort((x, y) => (lado === 1 ? +y.to[1] - +x.to[1] : +x.to[1] - +y.to[1]));
    for (const a of avances) {
      const c2 = new Chess(fen);
      c2.move(a.lan);
      if (c2.isGameOver()) continue;
      const v = await m.analizar(c2.fen(), { profundidad: 12 });
      if (lado * valorCp(v.lineas[0]) >= mejor - 30) return a.lan;
    }
    return r.mejor;
  })());
}

async function calcularJugada(fen: string, nivel: Nivel): Promise<string> {
  const m = motor();
  const legales = new Chess(fen).moves({ verbose: true });
  if (legales.length === 1) return legales[0].lan;

  if (nivel.uciElo) {
    const r = await m.analizar(fen, {
      tiempoMs: nivel.tiempoMs,
      opciones: { UCI_LimitStrength: true, UCI_Elo: nivel.uciElo },
    });
    return r.mejor;
  }
  if (!nivel.temperatura) {
    const r = await m.analizar(fen, { tiempoMs: nivel.tiempoMs ?? 1000 });
    return r.mejor;
  }

  // Nivel con ruido: a veces juega al azar, si no elige entre las mejores con "temperatura".
  if (Math.random() < (nivel.azar ?? 0)) {
    // Al azar, pero si puede dar mate en 1 a veces lo ve.
    return legales[Math.floor(Math.random() * legales.length)].lan;
  }
  const r = await m.analizar(fen, { profundidad: nivel.profundidad, multipv: Math.min(8, legales.length) });
  const signo = fen.split(' ')[1] === 'b' ? -1 : 1;
  const candidatos = r.lineas.filter((l) => l.pv.length).map((l) => ({ uci: l.pv[0], v: signo * valorCp(l) }));
  if (!candidatos.length) return r.mejor;
  const mejor = Math.max(...candidatos.map((c) => c.v));
  const pesos = candidatos.map((c) => Math.exp((Math.max(c.v - mejor, -3000)) / nivel.temperatura!));
  const total = pesos.reduce((a, b) => a + b, 0);
  let x = Math.random() * total;
  for (let i = 0; i < candidatos.length; i++) {
    x -= pesos[i];
    if (x <= 0) return candidatos[i].uci;
  }
  return candidatos[0].uci;
}
