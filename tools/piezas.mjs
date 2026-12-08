// Extrae las 12 piezas "cburnett" (licencia GPLv2+, de Colin M.L. Burnett) del CSS de chessground
// y las guarda como texto SVG en src/chess/piezas-base.ts, para poder recolorearlas en la app.
//   node tools/piezas.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const css = readFileSync('node_modules/@lichess-org/chessground/assets/chessground.cburnett.css', 'utf8');
const re = /piece\.(\w+)\.(white|black)\s*\{\s*background-image:\s*url\('data:image\/svg\+xml;base64,([^']+)'\)/g;
const piezas = {};
let m;
while ((m = re.exec(css))) piezas[`${m[2][0]}${m[1]}`] = Buffer.from(m[3], 'base64').toString('utf8');
if (Object.keys(piezas).length !== 12) throw new Error(`Encontré ${Object.keys(piezas).length} piezas, esperaba 12`);
const salida = `// Generado por tools/piezas.mjs — piezas "cburnett" (Colin M.L. Burnett, GPLv2+), vía chessground.
// Clave: color (w/b) + pieza (pawn, knight, bishop, rook, queen, king).
export const CBURNETT: Record<string, string> = ${JSON.stringify(piezas, null, 1)};
`;
writeFileSync('src/chess/piezas-base.ts', salida);
console.log('OK', Object.keys(piezas).join(' '));
