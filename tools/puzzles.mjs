// Extrae una selección de puzzles de la base de Lichess (dominio público, CC0) y la guarda
// en public/puzzles/ separada por franjas de rating (de a 100 puntos).
// Uso: npm run puzzles   (lee datos-crudos/puzzles/lichess_db_puzzle.csv.zst)
//
// Formato de Lichess: el FEN es la posición ANTES de la jugada del rival; la primera jugada
// de "Moves" es la del rival (se juega sola) y desde la segunda empieza la solución.
import { createReadStream, mkdirSync, writeFileSync } from 'node:fs';
import { createZstdDecompress } from 'node:zlib';
import { createInterface } from 'node:readline';

const ARCHIVO = 'datos-crudos/puzzles/lichess_db_puzzle.csv.zst';
const POR_TEMA = 70; // puzzles por tema y por franja
const MEZCLA = 500; // puzzles "de todo un poco" por franja
const MIN = 400, MAX = 2900;

const TEMAS = `mateIn1 mateIn2 mateIn3 mateIn4 mateIn5 fork pin skewer discoveredAttack doubleCheck hangingPiece trappedPiece
sacrifice deflection attraction clearance interference intermezzo xRayAttack zugzwang quietMove defensiveMove capturingDefender
backRankMate smotheredMate anastasiaMate arabianMate bodenMate doubleBishopMate dovetailMate hookMate killBoxMate vukovicMate
exposedKing kingsideAttack queensideAttack promotion underPromotion advancedPawn enPassant castling attackingF2F7
opening middlegame endgame rookEndgame pawnEndgame queenEndgame bishopEndgame knightEndgame queenRookEndgame
equality advantage crushing mate oneMove short long veryLong`.split(/\s+/);
const SET = new Set(TEMAS);

// cubetas[franja][tema] = { vistos, lista }  (muestreo al azar tipo "reservoir")
const cubetas = new Map();
function cubeta(franja, tema, tam) {
  let f = cubetas.get(franja);
  if (!f) cubetas.set(franja, (f = new Map()));
  let c = f.get(tema);
  if (!c) f.set(tema, (c = { vistos: 0, tam, lista: [] }));
  return c;
}
function meter(c, item) {
  c.vistos++;
  if (c.lista.length < c.tam) c.lista.push(item);
  else {
    const j = Math.floor(Math.random() * c.vistos);
    if (j < c.tam) c.lista[j] = item;
  }
}

let total = 0, aceptados = 0;
const entrada = createReadStream(ARCHIVO).pipe(createZstdDecompress());
const lineas = createInterface({ input: entrada, crlfDelay: Infinity });
let primera = true;
for await (const l of lineas) {
  if (primera) { primera = false; continue; }
  total++;
  const c = l.split(',');
  const [id, fen, moves, rating, rd, pop, plays, themes] = c;
  const r = +rating;
  if (+pop < 85 || +plays < 300 || +rd > 85 || r < MIN || r >= MAX + 100) continue;
  aceptados++;
  const temas = themes.split(' ').filter((t) => SET.has(t));
  const item = [id, fen, moves, r, temas.join(' ')];
  const franja = Math.floor(r / 100) * 100;
  meter(cubeta(franja, '*', MEZCLA), item);
  for (const t of temas) meter(cubeta(franja, t, POR_TEMA), item);
  if (total % 1_000_000 === 0) console.log(`  ${total / 1e6} M leídos…`);
}

mkdirSync('public/puzzles', { recursive: true });
const indice = { franjas: {}, temas: {} };
let guardados = 0;
for (const [franja, mapa] of [...cubetas.entries()].sort((a, b) => a[0] - b[0])) {
  const porId = new Map();
  for (const c of mapa.values()) for (const it of c.lista) porId.set(it[0], it);
  const lista = [...porId.values()];
  writeFileSync(`public/puzzles/r${String(franja).padStart(4, '0')}.json`, JSON.stringify(lista));
  indice.franjas[franja] = lista.length;
  for (const it of lista) for (const t of it[4].split(' ').filter(Boolean)) indice.temas[t] = (indice.temas[t] ?? 0) + 1;
  guardados += lista.length;
}
writeFileSync('public/puzzles/indice.json', JSON.stringify(indice));
console.log(`Leídos ${total}, aptos ${aceptados}, guardados ${guardados} en ${Object.keys(indice.franjas).length} franjas.`);
