// Consulta rápida a Stockfish para armar líneas de apertura.
//   node tools/consulta.mjs "1.e4 e5 2.Nf3 f5"            → las 4 mejores jugadas en esa posición
//   node tools/consulta.mjs "1.e4 e5 2.Nf3 f5" 18 6       → profundidad 18, 6 jugadas
//   node tools/consulta.mjs "fen:<FEN>"                   → desde un FEN
// Varias posiciones a la vez: separarlas con " ;; ".
import { spawn } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { Chess } from 'chess.js';

const [, , entrada = '', prof = '16', cuantas = '4'] = process.argv;
mkdirSync('tools/sf', { recursive: true });
if (!existsSync('tools/sf/stockfish.cjs')) {
  copyFileSync('public/engine/stockfish-19-lite-single.js', 'tools/sf/stockfish.cjs');
  copyFileSync('public/engine/stockfish-19-lite-single.wasm', 'tools/sf/stockfish.wasm');
}
const p = spawn(process.execPath, ['tools/sf/stockfish.cjs']);
let buf = '';
let oyente = null;
p.stdout.on('data', (d) => {
  buf += d.toString();
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const l = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    oyente?.(l);
  }
});
const esperar = (cmd, fin, alLinea) =>
  new Promise((res) => {
    oyente = (l) => {
      alLinea?.(l);
      if (fin(l)) res(l);
    };
    p.stdin.write(cmd + '\n');
  });

await esperar('uci', (l) => l === 'uciok');
p.stdin.write(`setoption name MultiPV value ${cuantas}\nsetoption name Hash value 64\n`);
await esperar('isready', (l) => l === 'readyok');

for (const parte of entrada.split(';;').map((s) => s.trim())) {
  const c = new Chess();
  if (parte.startsWith('fen:')) c.load(parte.slice(4).trim());
  else {
    const sans = parte.replace(/\d+\.(\.\.)?/g, ' ').split(/\s+/).filter(Boolean);
    for (const s of sans) {
      try {
        c.move(s);
      } catch {
        console.log(`✗ jugada ilegal "${s}" en ${c.fen()}`);
        break;
      }
    }
  }
  const lineas = new Map();
  p.stdin.write(`position fen ${c.fen()}\n`);
  await esperar(`go depth ${prof}`, (l) => l.startsWith('bestmove'), (l) => {
    if (!l.startsWith('info') || !l.includes(' pv ') || l.includes('bound')) return;
    const t = l.split(' ');
    const k = +t[t.indexOf('multipv') + 1];
    const i = t.indexOf('score');
    const s = t[i + 1] === 'cp' ? +t[i + 2] : `#${t[i + 2]}`;
    lineas.set(k, { s, pv: t.slice(t.indexOf('pv') + 1, t.indexOf('pv') + 9) });
  });
  const blancas = c.turn() === 'w';
  console.log(`\n${parte || 'inicio'}  (${blancas ? 'blancas' : 'negras'} mueven)`);
  for (const [, { s, pv }] of [...lineas].sort((a, b) => a[0] - b[0])) {
    const cc = new Chess(c.fen());
    const san = [];
    for (const u of pv) {
      try {
        san.push(cc.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san);
      } catch {
        break;
      }
    }
    const ev = typeof s === 'number' ? ((blancas ? s : -s) / 100).toFixed(2) : s;
    console.log(`  ${String(ev).padStart(6)}  ${san.join(' ')}`);
  }
}
p.stdin.write('quit\n');
p.kill();
