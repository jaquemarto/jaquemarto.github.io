// Carga de puzzles (selección de la base de Lichess, CC0) por franjas de rating.
export interface Puzzle {
  id: string;
  fen: string; // posición ANTES de la jugada del rival
  jugadas: string[]; // UCI; la [0] es del rival y se juega sola
  rating: number;
  temas: string[];
}

const cache = new Map<number, Promise<Puzzle[]>>();

function cargarFranja(franja: number): Promise<Puzzle[]> {
  const f = Math.max(400, Math.min(2800, franja));
  let p = cache.get(f);
  if (!p) {
    p = fetch(new URL(`puzzles/r${String(f).padStart(4, '0')}.json`, document.baseURI).href)
      .then((r) => (r.ok ? r.json() : []))
      .then((filas: [string, string, string, number, string][]) =>
        filas.map(([id, fen, mov, rating, temas]) => ({ id, fen, jugadas: mov.split(' '), rating, temas: temas.split(' ').filter(Boolean) })),
      )
      .catch(() => []);
    cache.set(f, p);
  }
  return p;
}

/** Elige un puzzle cerca del rating pedido (opcionalmente de un tema), evitando los ya vistos. */
export async function elegirPuzzle(rating: number, vistos: Set<string>, tema?: string): Promise<Puzzle | null> {
  const base = Math.floor(rating / 100) * 100;
  // Se busca primero en la franja propia y después cada vez más lejos.
  const orden = [0, 100, -100, 200, -200, 300, -300, 500, -500, 800, -800, 1200, -1200];
  for (const d of orden) {
    const franja = base + d;
    if (franja < 400 || franja > 2800) continue;
    const lista = await cargarFranja(franja);
    const aptos = lista.filter((p) => !vistos.has(p.id) && (!tema || p.temas.includes(tema)));
    if (aptos.length) return aptos[Math.floor(Math.random() * aptos.length)];
  }
  return null;
}

/** Elo simple para el rating de puzzles: sube más rápido al principio. */
export function nuevoRating(actual: number, puzzle: number, ok: boolean, resueltos: number): number {
  const k = resueltos < 30 ? 60 : resueltos < 100 ? 40 : 24;
  const esperado = 1 / (1 + Math.pow(10, (puzzle - actual) / 400));
  return Math.round(Math.max(100, actual + k * ((ok ? 1 : 0) - esperado)));
}
