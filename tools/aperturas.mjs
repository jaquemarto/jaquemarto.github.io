// Genera public/data/aperturas.json con TODAS las aperturas con nombre (≈3.500) de
// lichess-org/chess-openings (dominio público, CC0). Uso: npm run aperturas
// Entrada: datos-crudos/aperturas/a.tsv … e.tsv
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { Chess } from 'chess.js';

// Traducción de los nombres de familia más comunes (lo que va antes de ":").
const FAMILIAS = {
  'Sicilian Defense': 'Defensa Siciliana', 'French Defense': 'Defensa Francesa', 'Caro-Kann Defense': 'Defensa Caro-Kann',
  'Ruy Lopez': 'Apertura Española (Ruy López)', 'Italian Game': 'Apertura Italiana', "Queen's Gambit Declined": 'Gambito de Dama Declinado',
  "Queen's Gambit Accepted": 'Gambito de Dama Aceptado', "Queen's Gambit": 'Gambito de Dama', "King's Gambit": 'Gambito de Rey',
  "King's Gambit Accepted": 'Gambito de Rey Aceptado', "King's Gambit Declined": 'Gambito de Rey Declinado',
  'Scandinavian Defense': 'Defensa Escandinava', 'Pirc Defense': 'Defensa Pirc', 'Modern Defense': 'Defensa Moderna',
  'Alekhine Defense': 'Defensa Alekhine', 'Scotch Game': 'Apertura Escocesa', 'Vienna Game': 'Apertura Vienesa',
  'Petrov\'s Defense': 'Defensa Petrov', 'Philidor Defense': 'Defensa Philidor', 'Four Knights Game': 'Partida de los Cuatro Caballos',
  'Three Knights Opening': 'Apertura de los Tres Caballos', 'Two Knights Defense': 'Defensa de los Dos Caballos',
  "Bishop's Opening": 'Apertura de Alfil', 'Center Game': 'Partida del Centro', 'Danish Gambit': 'Gambito Danés',
  'Ponziani Opening': 'Apertura Ponziani', 'Latvian Gambit': 'Gambito Letón', 'Elephant Gambit': 'Gambito Elefante',
  "King's Pawn Game": 'Peón de Rey', "Queen's Pawn Game": 'Peón de Dama', "King's Indian Defense": 'Defensa India de Rey',
  "Queen's Indian Defense": 'Defensa India de Dama', 'Nimzo-Indian Defense': 'Defensa Nimzoindia', 'Grünfeld Defense': 'Defensa Grünfeld',
  'Slav Defense': 'Defensa Eslava', 'Semi-Slav Defense': 'Defensa Semieslava', 'Dutch Defense': 'Defensa Holandesa',
  'Benoni Defense': 'Defensa Benoni', 'Modern Benoni': 'Benoni Moderna', 'Benko Gambit': 'Gambito Benko', 'Budapest Defense': 'Defensa Budapest',
  'Catalan Opening': 'Apertura Catalana', 'English Opening': 'Apertura Inglesa', 'Réti Opening': 'Apertura Réti', 'Bird Opening': 'Apertura Bird',
  'London System': 'Sistema Londres', 'Trompowsky Attack': 'Ataque Trompowsky', 'Colle System': 'Sistema Colle',
  'Bogo-Indian Defense': 'Defensa Bogoindia', 'Old Indian Defense': 'Defensa India Antigua', 'Indian Defense': 'Defensa India',
  'Nimzowitsch Defense': 'Defensa Nimzowitsch', 'Owen Defense': 'Defensa Owen', "Nimzo-Larsen Attack": 'Ataque Nimzo-Larsen',
  "King's Indian Attack": 'Ataque Indio de Rey', 'Polish Opening': 'Apertura Polaca', 'Grob Opening': 'Apertura Grob',
  'Englund Gambit': 'Gambito Englund', 'Blackmar-Diemer Gambit': 'Gambito Blackmar-Diemer', 'Richter-Veresov Attack': 'Ataque Richter-Veresov',
  'Tarrasch Defense': 'Defensa Tarrasch', 'Semi-Tarrasch Defense': 'Defensa Semi-Tarrasch', 'Ragozin Defense': 'Defensa Ragozin',
  'Vienna Gambit': 'Gambito Vienés', 'Russian Game': 'Defensa Rusa (Petrov)', 'Rat Defense': 'Defensa Rata', 'Robatsch Defense': 'Defensa Robatsch',
  'Van Geet Opening': 'Apertura Van Geet', 'Hungarian Opening': 'Apertura Húngara', 'Zukertort Opening': 'Apertura Zukertort',
  'Horwitz Defense': 'Defensa Horwitz', 'Mieses Opening': 'Apertura Mieses', 'Saragossa Opening': 'Apertura Zaragoza',
  'Amar Opening': 'Apertura Amar', 'Anderssen Opening': 'Apertura Anderssen', 'Clemenz Opening': 'Apertura Clemenz',
  'Durkin Opening': 'Apertura Durkin', 'Kádas Opening': 'Apertura Kádas', 'Sodium Attack': 'Ataque Sodio', 'Ware Opening': 'Apertura Ware',
  'Barnes Opening': 'Apertura Barnes', 'Valencia Opening': 'Apertura Valencia', 'Lemming Defense': 'Defensa Lemming',
  'Borg Defense': 'Defensa Borg', 'St. George Defense': 'Defensa San Jorge', 'Goldsmith Defense': 'Defensa Goldsmith',
  'Carr Defense': 'Defensa Carr', 'Duras Gambit': 'Gambito Duras', 'Fried Fox Defense': 'Defensa Zorro Frito',
  'Gedult\'s Opening': 'Apertura Gedult', 'Kangaroo Defense': 'Defensa Canguro', 'Mikenas Defense': 'Defensa Mikenas',
  'Queen\'s Gambit Refused': 'Gambito de Dama Rechazado', 'Semi-Slav Defense Accepted': 'Semieslava Aceptada',
  'Australian Defense': 'Defensa Australiana', 'Czech Defense': 'Defensa Checa', 'Elephant Gambit Declined': 'Gambito Elefante Declinado',
  'Portuguese Opening': 'Apertura Portuguesa', 'Alapin Opening': 'Apertura Alapin', 'Dutch Defense Accepted': 'Holandesa Aceptada',
  'Rapport-Jobava System': 'Sistema Rapport-Jobava', 'Jobava London System': 'Londres Jobava', 'Torre Attack': 'Ataque Torre',
  'Stonewall Attack': 'Ataque Stonewall', 'Zukertort Defense': 'Defensa Zukertort', 'Pterodactyl Defense': 'Defensa Pterodáctilo',
  'Lion Defense': 'Defensa León', 'Neo-Grünfeld Defense': 'Neo-Grünfeld', 'Blumenfeld Countergambit': 'Contragambito Blumenfeld',
  'Albin Countergambit': 'Contragambito Albin', 'Chigorin Defense': 'Defensa Chigorin', 'Baltic Defense': 'Defensa Báltica',
  'Marshall Defense': 'Defensa Marshall', 'Symmetrical English Opening': 'Inglesa Simétrica',
};
// Palabras sueltas frecuentes.
const PALABRAS = [
  [/^Main line$/i, 'línea principal'], [/\bMain Line\b/gi, 'línea principal'], [/\bExchange\b/g, 'del cambio'], [/\bAdvance\b/g, 'del avance'],
  [/\bClassical\b/g, 'clásica'], [/\bModern\b/g, 'moderna'], [/\bOpen\b/g, 'abierta'], [/\bClosed\b/g, 'cerrada'], [/\bDeferred\b/g, 'diferida'],
  [/\bOrthodox\b/g, 'ortodoxa'], [/\bSymmetrical\b/g, 'simétrica'], [/\bReversed\b/g, 'invertida'], [/\bOld\b/g, 'antigua'],
  [/\bAccepted\b/g, 'aceptado'], [/\bDeclined\b/g, 'declinado'], [/\bwith\b/g, 'con'],
];
// "Najdorf Variation" → "variante Najdorf" (en castellano el sustantivo va primero).
const SUSTANTIVOS = [
  ['Variation', 'variante'], ['Countergambit', 'contragambito'], ['Gambit', 'gambito'], ['Attack', 'ataque'],
  ['Defense', 'defensa'], ['Line', 'línea'], ['System', 'sistema'], ['Trap', 'trampa'], ['Opening', 'apertura'],
];

function traducirSegmento(seg) {
  let s = seg.trim();
  for (const [en, es] of SUSTANTIVOS) {
    const m = s.match(new RegExp(`^(.*?)\\s*\\b${en}\\b\\s*(.*)$`));
    if (m) {
      const antes = m[1].trim();
      const despues = m[2].trim();
      s = [es, antes, despues].filter(Boolean).join(' ');
      break;
    }
  }
  for (const [re, es] of PALABRAS) s = s.replace(re, es);
  return s;
}

function traducir(nombre) {
  const [fam, ...resto] = nombre.split(':');
  const partesFam = fam.split(',');
  const famEs = FAMILIAS[fam.trim()] ?? FAMILIAS[partesFam[0].trim()] ?? partesFam[0].trim();
  const extraFam = FAMILIAS[fam.trim()] ? [] : partesFam.slice(1).map(traducirSegmento);
  const segs = [...extraFam, ...(resto.length ? resto.join(':').split(',').map(traducirSegmento) : [])];
  return segs.length ? `${famEs}: ${segs.join(', ')}` : famEs;
}

const salida = [];
for (const letra of ['a', 'b', 'c', 'd', 'e']) {
  const filas = readFileSync(`datos-crudos/aperturas/${letra}.tsv`, 'utf8').trim().split('\n').slice(1);
  for (const fila of filas) {
    const [eco, nombre, pgn] = fila.split('\t');
    const c = new Chess();
    const sans = pgn.replace(/\d+\.\s*/g, '').trim().split(/\s+/);
    for (const s of sans) c.move(s);
    const epd = c.fen().split(' ').slice(0, 4).join(' ');
    salida.push([eco, traducir(nombre), nombre, sans.join(' '), epd]);
  }
}
mkdirSync('public/data', { recursive: true });
writeFileSync('public/data/aperturas.json', JSON.stringify(salida));
console.log(`OK: ${salida.length} aperturas → public/data/aperturas.json`);
