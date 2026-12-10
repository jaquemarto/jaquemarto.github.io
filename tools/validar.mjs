// Validador del contenido: revisa TODAS las lecciones, aperturas y finales.
//   npm run validar            → reglas (jugadas legales, FEN, soluciones) — rápido
//   npm run validar -- --motor → además revisa con Stockfish que las soluciones sean buenas
//   npm run validar -- --motor --solo=aperturas   (o =curso / =finales)
//   npm run validar -- --motor --modulo=m8,m9      → solo esos módulos del curso
//   Con --motor también avisa si otra jugada es casi igual de buena (ejercicio con dos respuestas).
// Sale con código 1 si encuentra errores (los "avisos" no cortan).
import { createServer } from 'vite';
import { spawn } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { Chess } from 'chess.js';

const conMotor = process.argv.includes('--motor');
const solo = (process.argv.find((a) => a.startsWith('--solo=')) ?? '').slice(7);
const soloModulos = (process.argv.find((a) => a.startsWith('--modulo=')) ?? '').slice(9).split(',').filter(Boolean);
const errores = [];
const avisos = [];
const err = (donde, msg) => errores.push(`✗ ${donde}: ${msg}`);
const avisar = (donde, msg) => avisos.push(`! ${donde}: ${msg}`);

// ---------- Stockfish (el mismo motor de la app, corriendo en Node) ----------
class Motor {
  constructor() {
    mkdirSync('tools/sf', { recursive: true });
    if (!existsSync('tools/sf/stockfish.cjs')) {
      copyFileSync('public/engine/stockfish-19-lite-single.js', 'tools/sf/stockfish.cjs');
      copyFileSync('public/engine/stockfish-19-lite-single.wasm', 'tools/sf/stockfish.wasm');
    }
    this.p = spawn(process.execPath, ['tools/sf/stockfish.cjs']);
    this.buf = '';
    this.oyentes = [];
    this.p.stdout.on('data', (d) => {
      this.buf += d.toString();
      let i;
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const l = this.buf.slice(0, i).trim();
        this.buf = this.buf.slice(i + 1);
        for (const o of this.oyentes.slice()) o(l);
      }
    });
  }
  esperar(cmd, fin, alLinea) {
    return new Promise((res) => {
      const o = (l) => {
        alLinea?.(l);
        if (fin(l)) {
          this.oyentes = this.oyentes.filter((x) => x !== o);
          res(l);
        }
      };
      this.oyentes.push(o);
      this.p.stdin.write(cmd + '\n');
    });
  }
  async iniciar() {
    await this.esperar('uci', (l) => l === 'uciok');
    this.p.stdin.write('setoption name Hash value 64\n');
    await this.esperar('isready', (l) => l === 'readyok');
  }
  /** Evaluación desde el punto de vista del que mueve: { cp } o { mate }, y la mejor jugada. */
  async evaluar(fen, profundidad = 16) {
    let ultimo = null;
    this.p.stdin.write(`position fen ${fen}\n`);
    const fin = await this.esperar(`go depth ${profundidad}`, (l) => l.startsWith('bestmove'), (l) => {
      if (l.startsWith('info') && l.includes(' score ') && !l.includes('bound')) {
        const t = l.split(' ');
        const i = t.indexOf('score');
        ultimo = t[i + 1] === 'cp' ? { cp: +t[i + 2] } : { mate: +t[i + 2] };
      }
    });
    return { ...(ultimo ?? { cp: 0 }), mejor: fin.split(' ')[1] };
  }
  /** Las n mejores jugadas (UCI) con su evaluación para el que mueve. */
  async variantes(fen, profundidad = 16, n = 2) {
    const lineas = [];
    this.p.stdin.write(`setoption name MultiPV value ${n}\n`);
    this.p.stdin.write(`position fen ${fen}\n`);
    await this.esperar(`go depth ${profundidad}`, (l) => l.startsWith('bestmove'), (l) => {
      if (!l.startsWith('info') || !l.includes(' score ') || l.includes('bound') || !l.includes(' pv ')) return;
      const t = l.split(' ');
      const k = +(t[t.indexOf('multipv') + 1] || 1);
      const i = t.indexOf('score');
      lineas[k - 1] = { ...(t[i + 1] === 'cp' ? { cp: +t[i + 2] } : { mate: +t[i + 2] }), uci: t[t.indexOf('pv') + 1] };
    });
    this.p.stdin.write('setoption name MultiPV value 1\n');
    return lineas.filter(Boolean);
  }
  cerrar() {
    this.p.stdin.write('quit\n');
    this.p.kill();
  }
}
const valor = (e) => (e.mate !== undefined ? (e.mate > 0 ? 10000 - e.mate * 10 : -10000 - e.mate * 10) : e.cp);

// ---------- Utilidades ----------
const ES_UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
function fenSintaxis(fen) {
  const filas = fen.split(' ')[0].split('/');
  if (filas.length !== 8) return false;
  return filas.every((f) => [...f].reduce((n, c) => n + (/\d/.test(c) ? +c : /[prnbqkPRNBQK]/.test(c) ? 1 : 99), 0) === 8);
}
function jugarAlt(chess, alt) {
  if (alt === '#') {
    for (const m of chess.moves({ verbose: true })) {
      chess.move(m);
      if (chess.isCheckmate()) return m;
      chess.undo();
    }
    return null;
  }
  try {
    return chess.move(ES_UCI.test(alt) ? { from: alt.slice(0, 2), to: alt.slice(2, 4), promotion: alt[4] } : alt);
  } catch {
    return null;
  }
}

// Mínimo de jugadas para comer todas las estrellas (búsqueda en anchura), igual que el componente Estrellas.
function minimoEstrellas(fen, estrellas) {
  const filas = fen.split(' ')[0].split('/').map((f) => f.replace(/\d/g, (d) => '.'.repeat(+d)).split(''));
  const piezas = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (/[A-Z]/.test(filas[r][c])) piezas.push([r, c, filas[r][c]]);
  // Se mueve una sola pieza: la primera que no sea peón (los peones blancos son obstáculos).
  const principal = piezas.find((p) => p[2] !== 'P') ?? piezas[0];
  const bloqueos = new Set(piezas.filter((p) => p !== principal).map((p) => p[0] * 8 + p[1]));
  const sq = (k) => (8 - +k[1]) * 8 + 'abcdefgh'.indexOf(k[0]);
  const objetivos = estrellas.map(sq);
  const destinos = (pos, tipo) => {
    const r = Math.floor(pos / 8), c = pos % 8, out = [];
    const ok = (rr, cc) => rr >= 0 && rr < 8 && cc >= 0 && cc < 8;
    const desl = (dirs) => {
      for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (ok(rr, cc) && !bloqueos.has(rr * 8 + cc)) {
          out.push(rr * 8 + cc);
          if (/[a-z]/.test(filas[rr][cc]) && !objetivos.includes(rr * 8 + cc)) break;
          if (/[a-z]/.test(filas[rr][cc])) break;
          rr += dr;
          cc += dc;
        }
      }
    };
    const R = [[1, 0], [-1, 0], [0, 1], [0, -1]], D = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    if (tipo === 'R') desl(R);
    if (tipo === 'B') desl(D);
    if (tipo === 'Q') desl([...R, ...D]);
    if (tipo === 'K') for (const [dr, dc] of [...R, ...D]) if (ok(r + dr, c + dc) && !bloqueos.has((r + dr) * 8 + c + dc)) out.push((r + dr) * 8 + c + dc);
    if (tipo === 'N') for (const [dr, dc] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) if (ok(r + dr, c + dc) && !bloqueos.has((r + dr) * 8 + c + dc)) out.push((r + dr) * 8 + c + dc);
    if (tipo === 'P') {
      if (ok(r - 1, c) && filas[r - 1][c] === '.' ) out.push((r - 1) * 8 + c);
      if (r === 6 && filas[5][c] === '.' && filas[4][c] === '.') out.push(4 * 8 + c);
      for (const dc of [-1, 1]) if (ok(r - 1, c + dc) && /[a-z]/.test(filas[r - 1][c + dc])) out.push((r - 1) * 8 + c + dc);
    }
    return out;
  };
  const inicio = principal[0] * 8 + principal[1];
  const todas = (1 << objetivos.length) - 1;
  const clave = (p, t, m) => `${p},${t},${m}`;
  let frontera = [[inicio, principal[2], 0]];
  const vistos = new Set([clave(inicio, principal[2], 0)]);
  for (let n = 1; n <= 12; n++) {
    const sig = [];
    for (const [p, t, m] of frontera) {
      for (const d of destinos(p, t)) {
        let mm = m;
        const k = objetivos.indexOf(d);
        if (k >= 0) mm |= 1 << k;
        const tt = t === 'P' && d < 8 ? 'Q' : t;
        if (mm === todas) return n;
        const cl = clave(d, tt, mm);
        if (!vistos.has(cl)) {
          vistos.add(cl);
          sig.push([d, tt, mm]);
        }
      }
    }
    frontera = sig;
  }
  return Infinity;
}

// ---------- Carga del contenido (con Vite, que entiende TypeScript) ----------
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { MODULOS } = await vite.ssrLoadModule('/src/content/curso/index.ts');
const { CURSOS } = await vite.ssrLoadModule('/src/content/aperturas/index.ts');
const { RETOS } = await vite.ssrLoadModule('/src/content/aperturas/retos.ts');
const { FINALES } = await vite.ssrLoadModule('/src/content/finales.ts');
const { leerLinea } = await vite.ssrLoadModule('/src/chess/lineas.ts');
const { APOYOS } = await vite.ssrLoadModule('/src/content/curso/ejemplos.ts');
await vite.close();

const motor = conMotor ? new Motor() : null;
if (motor) await motor.iniciar();

async function revisarJugar(donde, fen, objetivo) {
  let c;
  try {
    c = new Chess(fen);
  } catch (e) {
    return err(donde, `FEN inválido (${e.message})`);
  }
  if (c.isGameOver()) return err(donde, 'la posición ya está terminada');
  if (!motor) return;
  const e = await motor.evaluar(fen, 20);
  const v = valor(e);
  if (['mate', 'ganar', 'coronar'].includes(objetivo) && v < 250) err(donde, `objetivo "${objetivo}" pero Stockfish evalúa ${JSON.stringify(e)} para el que mueve`);
  if (objetivo === 'tablas' && (v < -150 || v > 400)) err(donde, `objetivo "tablas" pero Stockfish evalúa ${JSON.stringify(e)} para el que mueve`);
}

// ---------- Curso ----------
const ids = new Set();
if (!solo || solo === 'curso') {
  for (const m of MODULOS) {
    for (const l of m.lecciones) {
      if (ids.has(l.id)) err(l.id, 'id de lección repetido');
      ids.add(l.id);
      if (soloModulos.length && !soloModulos.includes(m.id)) continue;
      for (const [i, p] of l.pasos.entries()) {
        const donde = `${m.id}/${l.id} paso ${i + 1} (${p.tipo})`;
        if ('fen' in p && p.fen && !fenSintaxis(p.fen)) err(donde, `FEN mal escrito: ${p.fen}`);
        if (p.tipo === 'pregunta' && (p.correcta < 0 || p.correcta >= p.opciones.length)) err(donde, 'respuesta correcta fuera de rango');
        // Ejemplos para mirar (curso/ejemplos.ts): posición legal y flechas sobre casillas reales.
        for (const [k, e] of (p.ejemplos ?? []).entries()) {
          const dondeE = `${donde} ejemplo ${k + 1}`;
          try {
            new Chess(e.fen);
          } catch (x) {
            err(dondeE, `FEN inválido (${x.message})`);
          }
          for (const f of e.formas ?? []) if (!/^[GRBYP]?[a-h][1-8]([a-h][1-8])?$/.test(f)) err(dondeE, `flecha o círculo mal escrito: ${f}`);
          if (!e.texto?.trim()) err(dondeE, 'falta el texto del ejemplo');
        }
        if (p.tipo === 'casilla') for (const k of p.correctas) if (!/^[a-h][1-8]$/.test(k)) err(donde, `casilla inválida ${k}`);
        if (p.tipo === 'estrellas') {
          const min = minimoEstrellas(p.fen, p.estrellas);
          if (min === Infinity) err(donde, 'no se pueden alcanzar todas las estrellas');
          else if (p.maxJugadas && p.maxJugadas !== min) err(donde, `maxJugadas=${p.maxJugadas} pero el mínimo real es ${min}`);
        }
        if (p.tipo === 'jugar') await revisarJugar(donde, p.fen, p.objetivo);
        if (p.tipo === 'jugada') {
          let c;
          try {
            c = new Chess(p.fen);
          } catch (e) {
            err(donde, `FEN inválido (${e.message})`);
            continue;
          }
          for (const [k, paso] of p.solucion.entries()) {
            const alts = paso.split('|');
            for (const a of alts.slice(1)) {
              const prueba = new Chess(c.fen());
              if (!jugarAlt(prueba, a)) err(donde, `alternativa ilegal "${a}" en la jugada ${k + 1}`);
            }
            const antes = c.fen();
            const mov = jugarAlt(c, alts[0]);
            if (!mov) {
              err(donde, `jugada ilegal "${alts[0]}" (paso ${k + 1} de la solución) en ${antes}`);
              break;
            }
            // Las jugadas del alumno son las de índice par: se revisan con el motor.
            if (motor && k % 2 === 0) {
              const mejor = await motor.evaluar(antes, 18);
              const despues = await motor.evaluar(c.fen(), 17);
              const perdida = valor(mejor) - -valor(despues);
              const esMate = c.isCheckmate();
              const esLaMejor = mov.from + mov.to + (mov.promotion ?? '') === mejor.mejor;
              if (!esMate && !esLaMejor && perdida > 120 && !(valor(mejor) > 5000 && -valor(despues) > 5000))
                err(donde, `"${mov.san}" pierde ${perdida}cp frente a la mejor (${mejor.mejor}, ${JSON.stringify({ cp: mejor.cp, mate: mejor.mate })})`);
              // ¿Hay otra jugada casi igual de buena que el alumno podría elegir y que no está aceptada?
              // Los ejercicios guiados piden una jugada concreta: otras igual de buenas no son un problema.
              const vs = p.guiada ? [] : await motor.variantes(antes, 16, 2);
              const aceptadas = alts.map((a) => a.replace(/[+#]/g, ''));
              const mejorV = valor(vs[0] ?? mejor);
              for (const v of vs) {
                const otra = new Chess(antes).move({ from: v.uci.slice(0, 2), to: v.uci.slice(2, 4), promotion: v.uci[4] });
                if (!otra || aceptadas.includes(otra.san.replace(/[+#]/g, '')) || alts.includes('#')) continue;
                // Igual de buena: mate igual de rápido, o menos de 70cp de diferencia sin quedar perdido.
                const igual = mejorV > 5000 ? valor(v) >= mejorV : mejorV - valor(v) < 70 && valor(v) > -100;
                if (igual) avisar(donde, `"${otra.san}" es casi igual de buena que "${mov.san}" (${JSON.stringify(vs.map((x) => x.cp ?? 'M' + x.mate))}): aceptala con | o cambiá la posición`);
              }
            }
          }
          const ultima = p.solucion[p.solucion.length - 1];
          if (ultima.includes('#') && !c.isCheckmate()) err(donde, 'la solución dice mate pero la posición final no es mate');
          if (p.solucion.length % 2 === 0) avisar(donde, 'la solución termina con una jugada del rival');
        }
      }
    }
  }
}

// ---------- Aperturas ----------
if (!solo || solo === 'aperturas') {
  const vistasLineas = new Set();
  let totalLineas = 0;
  for (const curso of CURSOS) {
    const yo = curso.color === 'white' ? 'w' : 'b';
    // Si dos líneas llegan a la misma posición, tienen que pedir la misma jugada (si no, el repaso marca error).
    const pedidas = new Map();
    for (const cap of curso.capitulos) {
      for (const linea of cap.lineas) {
        totalLineas++;
        const donde = `${curso.id}/${cap.id}/${linea.id}`;
        const clave = `${curso.id}/${linea.id}`;
        if (vistasLineas.has(clave)) err(donde, 'id de línea repetido');
        vistasLineas.add(clave);
        const r = leerLinea(linea.pgn);
        if (r.error) {
          err(donde, r.error);
          continue;
        }
        if (!r.jugadas.length) err(donde, 'línea vacía');
        for (const j of r.jugadas) {
          if (j.fenAntes.split(' ')[1] !== yo) continue;
          const epd = j.fenAntes.split(' ').slice(0, 4).join(' ');
          const otra = pedidas.get(epd);
          if (otra && otra.san !== j.san) err(donde, `en la misma posición pide ${j.san} pero ${otra.donde} pide ${otra.san} (${epd})`);
          else if (!otra) pedidas.set(epd, { san: j.san, donde });
        }
        const ultima = r.jugadas[r.jugadas.length - 1];
        if (ultima && ultima.fenAntes.split(' ')[1] !== yo) avisar(donde, 'la línea termina con una jugada del rival (conviene terminar con una tuya)');
        if (motor && linea.etiqueta !== 'trampa') {
          for (const j of r.jugadas) {
            if (j.fenAntes.split(' ')[1] !== yo) continue;
            const mejor = await motor.evaluar(j.fenAntes, 14);
            const despues = await motor.evaluar(j.fenDespues, 13);
            const perdida = valor(mejor) - -valor(despues);
            if (perdida > 110 && valor(mejor) < 5000) avisar(donde, `${j.san} pierde ${perdida}cp (mejor ${mejor.mejor}) en ${j.fenAntes}`);
          }
          const fin = await motor.evaluar(ultima.fenDespues, 16);
          const paraMi = (ultima.fenDespues.split(' ')[1] === yo ? 1 : -1) * valor(fin);
          if (paraMi < -90) avisar(donde, `al final de la línea quedás peor (${paraMi}cp para vos)`);
        }
      }
    }
  }
  for (const [id, reto] of Object.entries(RETOS)) {
    const curso = CURSOS.find(c => c.id === id);
    const donde = id + '/reto';
    const { jugadas, error } = leerLinea(reto.posicion);
    const fen = jugadas.at(-1)?.fenDespues;
    if (!curso || !fen || error) {
      err(donde, error || 'curso o posición desconocida');
      continue;
    }
    if (fen.split(' ')[1] !== (curso.color === 'white' ? 'w' : 'b')) err(donde, 'le toca al rival');
    if (new Chess(fen).isGameOver()) err(donde, 'no se puede continuar la partida');
    if (reto.ejemplo) {
      const ejemplo = leerLinea(reto.ejemplo, fen);
      if (ejemplo.error || !ejemplo.jugadas.length) err(donde, ejemplo.error || 'continuación vacía');
    }
    if (!reto.opciones[reto.correcta] || new Set(reto.opciones).size !== reto.opciones.length) err(donde, 'respuestas inválidas');
  }
  console.log(`Aperturas: ${CURSOS.length} cursos, ${totalLineas} líneas y ${Object.keys(RETOS).length} retos de estrategia.`);
}

// ---------- Finales ----------
if (!solo || solo === 'finales') {
  const vistos = new Set();
  for (const f of FINALES) {
    if (vistos.has(f.id)) err(f.id, 'id repetido');
    vistos.add(f.id);
    if (!f.teorico) await revisarJugar(`finales/${f.id}`, f.fen, f.objetivo);
  }
  console.log(`Finales: ${FINALES.length} ejercicios.`);
}

motor?.cerrar();
// Cada clave de curso/ejemplos.ts tiene que apuntar a un paso de texto o pregunta que exista.
if (!solo || solo === 'curso') {
  const lecciones = new Map(MODULOS.flatMap((m) => m.lecciones.map((l) => [l.id, l])));
  for (const clave of Object.keys(APOYOS)) {
    const [id, n] = clave.split('#');
    const paso = lecciones.get(id)?.pasos[+n];
    if (!paso) err(`ejemplos.ts ${clave}`, 'no existe ese paso');
    else if (paso.tipo !== 'texto' && paso.tipo !== 'pregunta') err(`ejemplos.ts ${clave}`, `apunta a un paso de tipo ${paso.tipo}`);
  }
}

const totalLecciones = MODULOS.reduce((n, m) => n + m.lecciones.length, 0);
const totalPasos = MODULOS.reduce((n, m) => n + m.lecciones.reduce((k, l) => k + l.pasos.length, 0), 0);
console.log(`Curso: ${MODULOS.length} módulos, ${totalLecciones} lecciones, ${totalPasos} pasos.`);
for (const a of avisos) console.log(a);
for (const e of errores) console.log(e);
console.log(errores.length ? `\n${errores.length} errores, ${avisos.length} avisos.` : `\nSin errores (${avisos.length} avisos).`);
process.exit(errores.length ? 1 : 0);
