// Skins de tablero y de piezas. Los tableros se dibujan acá mismo como SVG (colores + texturas
// generadas), así que no hace falta bajar imágenes. Las piezas salen del juego "cburnett" y se
// recolorean; también hay un juego tipográfico que usa las figuras ♔♕♖ de la fuente del sistema.
import { CBURNETT } from './piezas-base';

export interface SkinTablero {
  id: string;
  nombre: string;
  claro: string;
  oscuro: string;
  textura?: 'madera' | 'marmol' | 'corazones' | 'estrellas' | 'lino' | 'pinceladas';
  /** Color de la última jugada y la casilla elegida. */
  marca?: string;
}

export const TABLEROS: SkinTablero[] = [
  { id: 'verde', nombre: 'Verde', claro: '#ebecd0', oscuro: '#739552' },
  { id: 'marron', nombre: 'Marrón', claro: '#f0d9b5', oscuro: '#b58863' },
  { id: 'madera', nombre: 'Madera', claro: '#e9c999', oscuro: '#a5703f', textura: 'madera' },
  { id: 'nogal', nombre: 'Nogal', claro: '#dcb688', oscuro: '#7a4a2b', textura: 'madera' },
  { id: 'arena', nombre: 'Arena', claro: '#efe3c8', oscuro: '#c2a173', textura: 'lino' },
  { id: 'marmol', nombre: 'Mármol', claro: '#f3f2ef', oscuro: '#a8a39a', textura: 'marmol' },
  { id: 'azul', nombre: 'Azul', claro: '#dee3e6', oscuro: '#8ca2ad' },
  { id: 'hielo', nombre: 'Hielo', claro: '#eaf0f6', oscuro: '#a7bdd3' },
  { id: 'oceano', nombre: 'Océano', claro: '#d8e6f1', oscuro: '#5b87b2' },
  { id: 'menta', nombre: 'Menta', claro: '#edf5ec', oscuro: '#86b399' },
  { id: 'gris', nombre: 'Torneo', claro: '#e8e8e8', oscuro: '#9b9b9b' },
  { id: 'noche', nombre: 'Noche', claro: '#a3a9b3', oscuro: '#4a5361' },
  { id: 'coral', nombre: 'Coral', claro: '#f4e4d7', oscuro: '#d58d78' },
  { id: 'purpura', nombre: 'Púrpura', claro: '#efeaf7', oscuro: '#8b77bd' },
  { id: 'rosa', nombre: 'Rosa empolvado', claro: '#fbeef2', oscuro: '#dfa8bc', marca: 'rgba(255, 226, 120, 0.6)' },
  { id: 'rosa-corazones', nombre: 'Rosa con corazones', claro: '#fdf1f5', oscuro: '#e6b1c5', textura: 'corazones', marca: 'rgba(255, 226, 120, 0.6)' },
  { id: 'lila', nombre: 'Lila', claro: '#f1ebfa', oscuro: '#a38ad3', marca: 'rgba(255, 230, 140, 0.6)' },
  { id: 'lila-brillos', nombre: 'Lila con brillitos', claro: '#f0e9fb', oscuro: '#9479cf', textura: 'estrellas', marca: 'rgba(255, 230, 140, 0.6)' },
  // Van Gogh: casillas pintadas con pinceladas cortas, suaves para que las piezas se lean.
  { id: 'noche-estrellada', nombre: 'Noche estrellada', claro: '#ece0b0', oscuro: '#6888c4', textura: 'pinceladas', marca: 'rgba(235, 150, 20, 0.6)' },
  { id: 'girasoles', nombre: 'Girasoles', claro: '#f6e8b8', oscuro: '#c9973c', textura: 'pinceladas', marca: 'rgba(90, 140, 220, 0.42)' },
  { id: 'almendro', nombre: 'Almendro en flor', claro: '#f4f3ea', oscuro: '#86b4c9', textura: 'pinceladas', marca: 'rgba(235, 150, 20, 0.55)' },
];

export interface SkinPiezas {
  id: string;
  nombre: string;
  /** SVG de cada pieza: clave "w"/"b" + pawn/knight/bishop/rook/queen/king. */
  svg: (clave: string) => string;
  credito: string;
}

/** Recolorea las piezas cburnett: relleno blanco, relleno negro y contorno. */
function recolor(blanca: string, negra: string, contornoBlancas = '#000', detalleNegras = '#fff') {
  return (clave: string) => {
    const s = CBURNETT[clave];
    if (clave[0] === 'w') return s.replace(/#fff\b/g, blanca).replace(/#000\b/g, contornoBlancas);
    return s.replace(/#000\b/g, negra).replace(/#fff\b/g, detalleNegras).replace(/#ececec\b/g, detalleNegras);
  };
}

const GLIFOS: Record<string, string> = { king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟' };

/** Piezas dibujadas con la fuente del sistema (♚♛♜…). */
function tipografica(blanca: string, negra: string) {
  return (clave: string) => {
    const g = GLIFOS[clave.slice(1)] + '︎';
    const w = clave[0] === 'w';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><text x="22.5" y="38.5" font-size="40" text-anchor="middle" font-family="'Segoe UI Symbol','DejaVu Sans','Noto Sans Symbols2','Arial Unicode MS',serif" fill="${w ? blanca : negra}" stroke="${w ? '#222' : negra}" stroke-width="${w ? 1.1 : 0.6}" stroke-linejoin="round">${g}</text></svg>`;
  };
}

/** Adornos planos para el juego "Pop-punk plano": cada pieza lleva su símbolo en la esquina, fuera de la silueta. */
const ESTRELLA = 'M0 -4 L1.1 -1.3 L4 -1.2 L1.7 0.6 L2.5 3.5 L0 1.8 L-2.5 3.5 L-1.7 0.6 L-4 -1.2 L-1.1 -1.3Z';
const DESTELLO = 'M0 -4 C0.4 -1 1 -0.4 4 0 C1 0.4 0.4 1 0 4 C-0.4 1 -1 0.4 -4 0 C-1 -0.4 -0.4 -1 0 -4Z';
const CORAZON = 'M0 3.4 C-5 -0.2 -3.2 -4.4 0 -1.8 C3.2 -4.4 5 -0.2 0 3.4Z';
const MARIPOSA = 'M0 -2.6 L0 3 M0 0 C-1.5 -4.2 -5 -4.2 -4.4 -1 C-4 0.6 -1.6 0.6 0 0 C-1.8 1 -3.4 2.8 -2 3.6 C-0.9 4.1 -0.3 2 0 0 C1.6 0.6 4 0.6 4.4 -1 C5 -4.2 1.5 -4.2 0 0 C0.3 2 0.9 4.1 2 3.6 C3.4 2.8 1.8 1 0 0Z';
const ADORNO: Record<string, string> = { pawn: ESTRELLA, knight: MARIPOSA, bishop: DESTELLO, rook: CORAZON, queen: MARIPOSA, king: ESTRELLA };

function popPlano(clave: string) {
  const w = clave[0] === 'w';
  const rol = clave.slice(1);
  // Algunas piezas negras de cburnett no declaran relleno (negro por defecto): se lo damos con un <g>.
  const base = recolor('#fbf6ff', '#3d2459', '#3d2459', '#e6d6ff')(clave).replace(/(<svg[^>]*>)/, '$1<g fill="#3d2459">');
  const color = w ? '#b48ae6' : '#7d4fc0';
  const forma = (d: string, x: number, y: number, s: number) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="${d}" fill="${color}" stroke="#3d2459" stroke-width="${0.9 / s}" stroke-linejoin="round"/>`;
  // La dama ocupa todo el ancho de arriba con su corona: sus adornos van abajo, a los costados de la base.
  const adorno =
    rol === 'queen'
      ? forma(ADORNO[rol], 40.5, 38, 1.05) + forma(DESTELLO, 4.5, 38, 0.6)
      : forma(ADORNO[rol], 38.5, 7, 1.15) + forma(DESTELLO, 6.5, 12, 0.6);
  return base.replace(/<\/svg>\s*$/, `</g>${adorno}</svg>`);
}

/**
 * Piezas cburnett con el relleno "intervenido": el cuerpo se pinta con un estampado o degradé (definido con id="e")
 * y se mantiene la silueta clásica con su contorno.
 */
interface Estampa {
  /** <pattern> o <linearGradient> con id="e". */
  def: string;
  contorno: string;
  /** Color de las líneas claras de las piezas negras. */
  detalle: string;
}

function estampada(blancas: Estampa, negras: Estampa) {
  return (clave: string) => {
    const w = clave[0] === 'w';
    const e = w ? blancas : negras;
    let s = CBURNETT[clave].replace(w ? /fill="#fff"/g : /fill="#000"/g, 'fill="url(#e)"').replace(/#000\b/g, e.contorno);
    if (!w) s = s.replace(/#(fff|ececec)\b/g, e.detalle);
    // Lo que no declara relleno es negro por defecto: en las negras es cuerpo, en las blancas es contorno.
    return s.replace(/(<svg[^>]*>)/, `$1<defs>${e.def}</defs><g fill="${w ? e.contorno : 'url(#e)'}">`).replace(/<\/svg>\s*$/, '</g></svg>');
  };
}

const trama = (tam: number, fondo: string, dibujo: string) =>
  `<pattern id="e" width="${tam}" height="${tam}" patternUnits="userSpaceOnUse"><rect width="${tam}" height="${tam}" fill="${fondo}"/>${dibujo}</pattern>`;
const en = (d: string, x: number, y: number, s: number, color: string, extra = '') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="${d}" fill="${color}"${extra}/>`;

const cuadrille = (fondo: string, banda: string, linea: string) =>
  trama(10, fondo, `<rect width="10" height="4" fill="${banda}" opacity=".55"/><rect width="4" height="10" fill="${banda}" opacity=".55"/><path d="M0 7.5h10M7.5 0v10" stroke="${linea}" stroke-width=".6"/>`);
const estrellitas = (fondo: string, color: string) => trama(11, fondo, en(ESTRELLA, 3, 3, 0.55, color) + en(ESTRELLA, 8.5, 8.5, 0.4, color) + en(DESTELLO, 8.5, 2.5, 0.3, color));
const corazones = (fondo: string, color: string) => trama(10, fondo, en(CORAZON, 2.8, 2.8, 0.6, color) + en(CORAZON, 7.8, 7.8, 0.6, color));
const mariposas = (fondo: string, color: string) => trama(12, fondo, en(MARIPOSA, 3.5, 3.5, 0.6, color) + en(MARIPOSA, 9.5, 9.5, 0.6, color));
const degrade = (arriba: string, abajo: string) =>
  `<linearGradient id="e" x1="0" y1="0" x2="0" y2="45" gradientUnits="userSpaceOnUse"><stop offset=".2" stop-color="${arriba}"/><stop offset=".9" stop-color="${abajo}"/></linearGradient>`;

const destellos = (fondo: string, color: string) =>
  trama(9, fondo, en(DESTELLO, 2.5, 2.5, 0.5, color) + en(DESTELLO, 7, 6.5, 0.35, color) + `<circle cx="6.5" cy="2" r=".55" fill="${color}"/><circle cx="2" cy="7.5" r=".45" fill="${color}"/>`);

/** Cada pieza con su propio estampado: [blancas, negras] por rol. */
function mezclada(porRol: Record<string, [Estampa, Estampa]>) {
  return (clave: string) => estampada(...porRol[clave.slice(1)])(clave);
}

const CLARO = { contorno: '#3d2459', detalle: '' };
const OSCURO = { contorno: '#1f0f33', detalle: '#f0e4ff' };

export const PIEZAS: SkinPiezas[] = [
  { id: 'cburnett', nombre: 'Clásicas', svg: (k) => CBURNETT[k], credito: 'cburnett — Colin M.L. Burnett, GPLv2+ (vía chessground de Lichess)' },
  { id: 'marfil', nombre: 'Marfil y ébano', svg: recolor('#fbf6ea', '#2b2622', '#3a2f25', '#e8dcc6'), credito: 'Recoloreo de cburnett' },
  { id: 'rosa', nombre: 'Rosas', svg: recolor('#fffafc', '#9b4d6e', '#6b3550', '#ffe3ee'), credito: 'Recoloreo de cburnett' },
  { id: 'lila', nombre: 'Lilas', svg: recolor('#fdfbff', '#4f3380', '#3c2a5e', '#e8dcff'), credito: 'Recoloreo de cburnett' },
  { id: 'azul', nombre: 'Azul marino', svg: recolor('#f7fbff', '#1f3b5c', '#1f3b5c', '#dbe9f7'), credito: 'Recoloreo de cburnett' },
  { id: 'poppunk-plano', nombre: 'Pop-punk plano', svg: popPlano, credito: 'Recoloreo de cburnett con estrellas, corazones y mariposas propias' },
  {
    id: 'pp-cuadrille',
    nombre: 'Pop-punk cuadrillé',
    svg: estampada(
      { def: cuadrille('#f7f0ff', '#c4a1ef', '#ff8cc6'), contorno: '#3d2459', detalle: '' },
      { def: cuadrille('#3a2157', '#7a52b8', '#ff8cc6'), contorno: '#1f0f33', detalle: '#f0e4ff' },
    ),
    credito: 'Silueta cburnett con estampado propio',
  },
  {
    id: 'pp-estrellas',
    nombre: 'Pop-punk estrellitas',
    svg: estampada(
      { def: estrellitas('#fbf7ff', '#b58be8'), contorno: '#3d2459', detalle: '' },
      { def: estrellitas('#2e1a47', '#c9a8ff'), contorno: '#1a0c2c', detalle: '#eadcff' },
    ),
    credito: 'Silueta cburnett con estampado propio',
  },
  {
    id: 'pp-corazones',
    nombre: 'Pop-punk corazones',
    svg: estampada(
      { def: corazones('#fff6fb', '#f7a6cf'), contorno: '#4a2142', detalle: '' },
      { def: corazones('#4a1f45', '#e0699f'), contorno: '#2a0f27', detalle: '#ffe1f0' },
    ),
    credito: 'Silueta cburnett con estampado propio',
  },
  {
    id: 'pp-mariposas',
    nombre: 'Pop-punk mariposas',
    svg: estampada(
      { def: mariposas('#f6f0ff', '#a98ae0'), contorno: '#35235a', detalle: '' },
      { def: mariposas('#2b2350', '#8f7fe0'), contorno: '#151033', detalle: '#e2dcff' },
    ),
    credito: 'Silueta cburnett con estampado propio',
  },
  {
    id: 'pp-mezcla',
    nombre: 'Pop-punk mezcla',
    // Peón estrellitas, caballo mariposas, alfil degradé, torre cuadrillé, dama corazones y rey brillitos.
    svg: mezclada({
      pawn: [{ def: estrellitas('#fbf7ff', '#b58be8'), ...CLARO }, { def: estrellitas('#2e1a47', '#c9a8ff'), ...OSCURO }],
      knight: [{ def: mariposas('#f6f0ff', '#a98ae0'), ...CLARO }, { def: mariposas('#2b2350', '#9a86ea'), ...OSCURO }],
      bishop: [{ def: degrade('#ffffff', '#f3b9dc'), ...CLARO }, { def: degrade('#8a4fc4', '#2a1240'), ...OSCURO }],
      rook: [{ def: cuadrille('#f7f0ff', '#c4a1ef', '#ff8cc6'), ...CLARO }, { def: cuadrille('#3a2157', '#7a52b8', '#ff8cc6'), ...OSCURO }],
      queen: [{ def: corazones('#fff6fb', '#f7a6cf'), ...CLARO }, { def: corazones('#45204f', '#e0699f'), ...OSCURO }],
      king: [{ def: destellos('#faf5ff', '#a77bdc'), ...CLARO }, { def: destellos('#2e1a47', '#d9c2ff'), ...OSCURO }],
    }),
    credito: 'Silueta cburnett con estampados propios, uno por pieza',
  },
  {
    id: 'pp-degrade',
    nombre: 'Pop-punk degradé',
    svg: estampada(
      { def: degrade('#ffffff', '#e3c9ff'), contorno: '#3d2459', detalle: '' },
      { def: degrade('#7a4fc0', '#2a1240'), contorno: '#1f0f33', detalle: '#f3e8ff' },
    ),
    credito: 'Silueta cburnett con degradé propio',
  },
  { id: 'tipo', nombre: 'Tipográficas', svg: tipografica('#ffffff', '#1b1b1b'), credito: 'Figuras Unicode de la fuente del sistema' },
];

const ROLES = ['pawn', 'knight', 'bishop', 'rook', 'queen', 'king'];
const url = (svg: string) => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;

/**
 * Pinceladas al estilo Van Gogh: en cada casilla, trazos cortos con luces y sombras del mismo color,
 * que siguen un remolino suave. Son tenues para no competir con las piezas. Siempre salen iguales (semilla fija).
 */
function pinceladas(casillas: number): string {
  let a = 1234567;
  const azar = () => ((a = (a * 16807) % 2147483647) / 2147483647);
  let luces = '';
  let sombras = '';
  const lado = casillas * 100;
  for (let f = 0; f < casillas; f++)
    for (let c = 0; c < casillas; c++)
      for (let i = 0; i < 11; i++) {
        const x = c * 100 + 16 + azar() * 68;
        const y = f * 100 + 16 + azar() * 68;
        // Dirección: un remolino grande centrado en el tablero, con algo de azar.
        const ang = Math.atan2(y - lado / 2, x - lado / 2) + Math.PI / 2 + (azar() - 0.5) * 0.9;
        const l = 8 + azar() * 6;
        const dx = (Math.cos(ang) * l).toFixed(1);
        const dy = (Math.sin(ang) * l).toFixed(1);
        const curva = `M${x.toFixed(1)} ${y.toFixed(1)}q${(+dx / 2 - +dy * 0.15).toFixed(1)} ${(+dy / 2 + +dx * 0.15).toFixed(1)} ${dx} ${dy}`;
        if (azar() < 0.5) luces += curva;
        else sombras += curva;
      }
  return `<g fill="none" stroke-linecap="round" stroke-width="5" shape-rendering="geometricPrecision"><path d="${luces}" stroke="#fff" opacity="0.2"/><path d="${sombras}" stroke="#000" opacity="0.07"/></g>`;
}

/** SVG del tablero completo (8×8 casillas de 100 unidades). */
export function svgTablero(t: SkinTablero, casillas = 8): string {
  const lado = casillas * 100;
  let oscuras = '';
  for (let f = 0; f < casillas; f++) for (let c = 0; c < casillas; c++) if ((f + c) % 2 === 1) oscuras += `M${c * 100} ${f * 100}h100v100h-100z`;
  let extra = '';
  if (t.textura === 'madera')
    extra = `<filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0025 0.09" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.13  0 0 0 0 0.03  0 0 0 0.55 -0.12"/></filter><rect width="${lado}" height="${lado}" filter="url(#f)"/>`;
  if (t.textura === 'marmol')
    extra = `<filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency="0.006 0.012" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.3  -0.9 -0.9 -0.9 1.2 0"/></filter><rect width="${lado}" height="${lado}" filter="url(#f)" opacity="0.35"/>`;
  if (t.textura === 'lino')
    extra = `<filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2"/><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0.18 0"/></filter><rect width="${lado}" height="${lado}" filter="url(#f)"/>`;
  if (t.textura === 'corazones' || t.textura === 'estrellas') {
    const forma =
      t.textura === 'corazones'
        ? (x: number, y: number) => `<path transform="translate(${x} ${y}) scale(0.55)" d="M10 18 C-4 8 2 -2 10 4 C18 -2 24 8 10 18Z"/>`
        : (x: number, y: number) => `<path transform="translate(${x} ${y}) scale(0.5)" d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z"/>`;
    let figuras = '';
    for (let f = 0; f < casillas; f++)
      for (let c = 0; c < casillas; c++) if ((f + c) % 2 === 1 && (f * 3 + c) % 3 === 0) figuras += forma(c * 100 + 78, f * 100 + 8);
    extra = `<g fill="#fff" opacity="0.45">${figuras}</g>`;
  }
  if (t.textura === 'pinceladas') extra = pinceladas(casillas);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" shape-rendering="crispEdges"><rect width="${lado}" height="${lado}" fill="${t.claro}"/><path fill="${t.oscuro}" d="${oscuras}"/>${extra}</svg>`;
}

export function urlTablero(t: SkinTablero, casillas = 8) {
  return url(svgTablero(t, casillas));
}

export function urlPieza(p: SkinPiezas, clave: string) {
  return url(p.svg(clave));
}

export function buscarTablero(id: string): SkinTablero {
  return TABLEROS.find((t) => t.id === id) ?? TABLEROS[0];
}

export function buscarPiezas(id: string): SkinPiezas {
  return PIEZAS.find((p) => p.id === id) ?? PIEZAS[0];
}

// ---------- Juegos de piezas extra (descargados con tools/piezas-lichess.mjs) ----------
export interface JuegoExtra {
  id: string;
  nombre: string;
  autor: string;
  licencia: string;
}

let extras: Promise<JuegoExtra[]> | null = null;

/** Juegos hechos para esta app (no los baja tools/piezas-lichess.mjs). Viven en public/piezas/<id>/ como webp. */
export const PROPIOS: JuegoExtra[] = [
  { id: 'poppunk', nombre: 'Pop-punk lila', autor: 'Hecho para esta escuela con Google Flow', licencia: 'uso personal' },
  { id: 'poppunk-fantasia', nombre: 'Pop-punk fantasía', autor: 'Hecho para esta escuela con Google Flow', licencia: 'uso personal' },
  { id: 'poppunk-clasicas', nombre: 'Pop-punk clásicas', autor: 'Hecho para esta escuela con Google Flow', licencia: 'uso personal' },
  { id: 'poppunk-ilustradas', nombre: 'Pop-punk ilustradas', autor: 'Hecho para esta escuela con Google Flow', licencia: 'uso personal' },
  { id: 'vangogh', nombre: 'Van Gogh', autor: 'Hecho para esta escuela con Google Flow', licencia: 'uso personal' },
];

/** Lee public/piezas/indice.json si existe y le suma los juegos propios. */
export function cargarPiezasExtra(): Promise<JuegoExtra[]> {
  extras ??= fetch(new URL('piezas/indice.json', document.baseURI).href)
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => [])
    .then((lista: JuegoExtra[]) => [...PROPIOS, ...lista]);
  return extras;
}

/** URL de una pieza de un juego extra: clave "w"/"b" + rol (pawn, knight…). */
export function urlPiezaExtra(id: string, clave: string) {
  const letra = { pawn: 'P', knight: 'N', bishop: 'B', rook: 'R', queen: 'Q', king: 'K' }[clave.slice(1)];
  const extension = id === 'monarchy' || PROPIOS.some((p) => p.id === id) ? 'webp' : 'svg';
  return `url("${new URL(`piezas/${id}/${clave[0]}${letra}.${extension}`, document.baseURI).href}")`;
}

/** CSS que aplica el tablero y las piezas elegidas a todos los tableros de la app. */
export function cssSkins(tableroId: string, piezasId: string): string {
  const t = buscarTablero(tableroId);
  const extra = piezasId.startsWith('x:') ? piezasId.slice(2) : null;
  const p = buscarPiezas(piezasId);
  let css = `.tablero{--claro:${t.claro};--oscuro:${t.oscuro};--marca:${t.marca ?? 'rgba(255, 255, 51, 0.5)'}}\n`;
  css += `.tablero cg-board{background-color:${t.oscuro};background-image:${urlTablero(t)}}\n`;
  for (const c of ['white', 'black'])
    for (const r of ROLES)
      css += `.cg-wrap piece.${r}.${c},.pieza-img.${r}.${c}{background-image:${extra ? urlPiezaExtra(extra, c[0] + r) : urlPieza(p, c[0] + r)}}\n`;
  return css;
}
