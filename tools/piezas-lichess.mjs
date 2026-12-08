// Descarga juegos de piezas libres del repositorio de Lichess (lichess-org/lila, carpeta public/piece)
// a public/piezas/<juego>/ y escribe public/piezas/indice.json con nombre, autor y licencia.
//   node tools/piezas-lichess.mjs
// Licencias según https://github.com/lichess-org/lila/blob/master/COPYING.md
// (las "no comerciales" sirven para uso personal; esta app no se vende).
import { mkdirSync, writeFileSync } from 'node:fs';

const JUEGOS = [
  ['merida', 'Mérida', 'Armando H. Marroquín', 'GPLv2+'],
  ['mono', 'Mono', 'Thibault Duplessis y Colin M. L. Burnett', 'GPLv2+'],
  ['chessnut', 'Chessnut', 'Alexis Luengas', 'Apache 2.0'],
  ['letter', 'Letras', 'usolando', 'AGPLv3+'],
  ['pirouetti', 'Pirouetti', 'pirouetti', 'AGPLv3+'],
  ['shapes', 'Formas', 'flugsio', 'CC BY-SA 4.0'],
  ['pixel', 'Pixel', 'therealqtpi', 'AGPLv3+'],
  ['rhosgfx', 'RhosGFX', 'RhosGFX', 'CC0'],
  ['fantasy', 'Fantasía', 'Maurizio Monge', 'MIT'],
  ['spatial', 'Espacial', 'Maurizio Monge', 'MIT'],
  ['celtic', 'Celtas', 'Maurizio Monge', 'MIT'],
  ['kiwen-suwi', 'Kiwen suwi', 'neverRare', 'CC BY 4.0'],
  ['mpchess', 'MPChess', 'Maxime Chupin', 'GPLv3+'],
  ['totoy', 'Totoy', 'Kosal Sen', 'CC BY 4.0'],
  ['papercut', 'Papel', 'Nikolay Anzarov', 'CC BY 4.0'],
  ['california', 'California', 'Jerry S.', 'CC BY-NC-SA 4.0'],
  ['caliente', 'Caliente', 'avi', 'CC BY-NC-SA 4.0'],
  ['maestro', 'Maestro', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['fresca', 'Fresca', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['cardinal', 'Cardinal', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['icpieces', 'IC', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['gioco', 'Gioco', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['tatiana', 'Tatiana', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['staunty', 'Staunty', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['dubrovny', 'Dubrovny', 'sadsnake1', 'CC BY-NC-SA 4.0'],
  ['anarcandy', 'Anarcandy', 'caderek', 'CC BY-NC-SA 4.0'],
  ['cooke', 'Cooke', 'fejfar', 'CC BY-NC-SA 4.0'],
  ['monarchy', 'Monarquía', 'slither77', 'CC BY-NC-SA 4.0'],
  ['xkcd', 'xkcd', 'Randall Munroe', 'CC BY-NC-SA 2.5'],
  ['horsey', 'Horsey', 'cham, michael1241', 'CC BY-NC-SA 4.0'],
  ['minimal-warmth', 'Mínimas cálidas', 'blunder_reign', 'CC BY-NC-SA 4.0'],
  ['chessboart', 'ChessboArt', 'Michał Fudalej', 'CC BY-NC-SA 4.0'],
];
const PIEZAS = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'];
const ORIGEN = 'https://raw.githubusercontent.com/lichess-org/lila/67990e12d0f26ceab31c88a53ba50c37823e2089';

async function descargar(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}

// Reunir y verificar los archivos antes de reemplazar el catálogo instalado.
const archivos = new Map();
for (const [id, nombre, autor, licencia] of JUEGOS) {
  const extension = id === 'monarchy' ? 'webp' : 'svg';
  const nombres = id === 'mono' ? PIEZAS.slice(0, 6).map(p => p[1]) : PIEZAS;
  await Promise.all(nombres.map(async p => {
    const ruta = `${id}/${p}.${extension}`;
    const datos = await descargar(`${ORIGEN}/public/piece/${ruta}`);
    if (extension === 'webp') {
      if (datos.toString('ascii', 0, 4) !== 'RIFF' || datos.toString('ascii', 8, 12) !== 'WEBP') throw new Error(ruta);
    } else if (!datos.toString().includes('<svg')) throw new Error(ruta);
    if (id === 'mono') {
      // El original representa los dos bandos en gris. Darles tonos diferenciables.
      for (const [color, tono] of [['w', '#fff'], ['b', '#222']]) {
        archivos.set(`${id}/${color}${p}.svg`, datos.toString().replaceAll('#888', tono));
      }
    } else archivos.set(ruta, datos);
  }));
  console.log('✓', nombre);
}
const avisos = {
  'CREDITOS.md': ORIGEN + '/COPYING.md',
  'LICENSE-AGPL.txt': ORIGEN + '/LICENSE',
  'LICENSE-MIT.txt': 'https://raw.githubusercontent.com/maurimo/chess-art/main/LICENSE',
  'LICENSE-Apache.txt': 'https://raw.githubusercontent.com/LexLuengas/chessnut-pieces/master/LICENSE.txt',
};
for (const [nombre, url] of Object.entries(avisos)) archivos.set(nombre, await descargar(url));
for (const [id] of JUEGOS) mkdirSync(`public/piezas/${id}`, { recursive: true });
for (const [ruta, datos] of archivos) writeFileSync(`public/piezas/${ruta}`, datos);
const indice = JUEGOS.map(([id, nombre, autor, licencia]) => ({ id, nombre, autor, licencia }));
writeFileSync('public/piezas/indice.json', JSON.stringify(indice, null, 1));
console.log(`${indice.length} juegos listos.`);
