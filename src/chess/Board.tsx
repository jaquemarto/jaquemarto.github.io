// Tablero interactivo (usa chessground, el tablero de Lichess).
import { useEffect, useRef, useState } from 'react';
import { Chessground } from '@lichess-org/chessground';
import type { Api } from '@lichess-org/chessground/api';
import type { Key } from '@lichess-org/chessground/types';
import type { DrawShape } from '@lichess-org/chessground/draw';
import { Chess } from 'chess.js';
import { destinos as calcularDestinos, colorDeFen, type Color } from './util';
import { sonar } from './sonido';
import { useProgreso } from '../store/progreso';

export interface PropsTablero {
  fen: string;
  orientacion?: Color;
  /** Quién puede mover. Sin valor = nadie (solo mirar). */
  mueve?: Color | 'both';
  /** Destinos a medida (si no se pasan, se calculan con las reglas). */
  destinos?: Map<Key, Key[]>;
  ultima?: Key[];
  /** Flechas y círculos (ver flechas() más abajo). */
  formas?: DrawShape[];
  alMover?: (desde: string, hasta: string, corona?: string) => void;
  alTocar?: (casilla: string) => void;
  /** Cambiar este número fuerza a redibujar la posición (p. ej. para deshacer un intento). */
  rev?: number;
  coordenadas?: boolean;
  /** Permite dibujar flechas con clic derecho. */
  dibujable?: boolean;
  /** Casillas resaltadas con una clase CSS (p. ej. { e4: 'pista' }). */
  resaltar?: Record<string, string>;
  /**
   * Color del jugador que puede hacer premoves (jugadas anticipadas) mientras el rival piensa.
   * Cuando le vuelve a tocar, el premove se juega solo si es legal.
   */
  premover?: Color;
}

// Pinceles: los de clic derecho imitan a chess.com (naranja; con Shift rojo, con Alt azul, con
// Shift+Alt verde). Los de las lecciones (letras G, R, B, Y, P) tienen claves propias.
const PINCELES = {
  green: { key: 'g', color: '#ffaa00', opacity: 0.8, lineWidth: 10 },
  red: { key: 'r', color: '#e0503f', opacity: 0.8, lineWidth: 10 },
  blue: { key: 'b', color: '#48a5e8', opacity: 0.8, lineWidth: 10 },
  yellow: { key: 'y', color: '#9fcf3f', opacity: 0.8, lineWidth: 10 },
  lv: { key: 'lv', color: '#5aa83c', opacity: 0.85, lineWidth: 10 },
  lr: { key: 'lr', color: '#d64a3f', opacity: 0.85, lineWidth: 10 },
  la: { key: 'la', color: '#3b86c9', opacity: 0.85, lineWidth: 10 },
  ly: { key: 'ly', color: '#e8b10c', opacity: 0.85, lineWidth: 10 },
  lp: { key: 'lp', color: '#3b86c9', opacity: 0.4, lineWidth: 14 },
};

const COLORES: Record<string, string> = { G: 'lv', R: 'lr', B: 'la', Y: 'ly', P: 'lp' };

/**
 * Convierte texto en flechas/círculos: 'Ge2e4' = flecha verde de e2 a e4, 'Rd5' = círculo rojo en d5.
 * Letras: G verde, R rojo, B azul, Y amarillo, P azul pálido. Sin letra = verde.
 */
export function flechas(lista: string[] = []): DrawShape[] {
  return lista.map((t) => {
    let color = 'lv';
    if (/^[GRBYP]/.test(t)) {
      color = COLORES[t[0]];
      t = t.slice(1);
    }
    return t.length >= 4
      ? { orig: t.slice(0, 2) as Key, dest: t.slice(2, 4) as Key, brush: color }
      : { orig: t.slice(0, 2) as Key, brush: color };
  });
}

const ESTRELLA =
  '<polygon points="50,14 60,40 88,40 65,57 74,85 50,68 26,85 35,57 12,40 40,40" fill="#f6c343" stroke="#8a6500" stroke-width="3"/>';

/** Estrellas para los ejercicios de "comé todas las estrellas". */
export function estrellas(casillas: string[]): DrawShape[] {
  return casillas.map((c) => ({ orig: c as Key, customSvg: { html: ESTRELLA } }));
}

function hayJaque(fen: string): boolean {
  try {
    return new Chess(fen).inCheck();
  } catch {
    return false;
  }
}

function destinosDeFen(fen: string): Map<Key, Key[]> {
  try {
    return calcularDestinos(new Chess(fen));
  } catch {
    return new Map();
  }
}

export default function Tablero(p: PropsTablero) {
  const ajustes = useProgreso().ajustes;
  const [marcadas, setMarcadas] = useState<Set<string>>(new Set());
  const ref = useRef<HTMLDivElement>(null);
  const cg = useRef<Api | null>(null);
  const props = useRef(p);
  props.current = p;
  const [coronando, setCoronando] = useState<{ desde: string; hasta: string; color: Color } | null>(null);
  const fenAnterior = useRef(p.fen);

  useEffect(() => {
    cg.current = Chessground(ref.current!, {
      fen: p.fen,
      orientation: p.orientacion ?? 'white',
      coordinates: p.coordenadas ?? ajustes.coordenadas,
      animation: { enabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches, duration: 140 },
      draggable: { distance: 3, autoDistance: false },
      highlight: { lastMove: true, check: true },
      premovable: { enabled: false, showDests: true },
      movable: {
        showDests: true,
        events: {
          after: (orig, dest) => {
            const pieza = cg.current?.state.pieces.get(dest);
            const ultimaFila = dest[1] === '8' || dest[1] === '1';
            if (pieza?.role === 'pawn' && ultimaFila && !props.current.destinos) {
              setCoronando({ desde: orig, hasta: dest, color: pieza.color });
              return;
            }
            props.current.alMover?.(orig, dest);
          },
        },
      },
      events: {
        select: (k) => props.current.alTocar?.(k),
      },
      drawable: {
        brushes: PINCELES,
        // Clic derecho en una casilla: la pinta de rojo (como chess.com) en vez de dibujar un círculo.
        onChange: (formas) => {
          const circulos = formas.filter((f) => !f.dest);
          if (!circulos.length) return;
          cg.current?.setShapes(formas.filter((f) => f.dest));
          setMarcadas((m) => {
            const n = new Set(m);
            for (const c of circulos) n.has(c.orig) ? n.delete(c.orig) : n.add(c.orig);
            return n;
          });
        },
      },
    });
    return () => cg.current?.destroy();
  }, []);

  useEffect(() => {
    if (!cg.current) return;
    const libre = !!p.destinos;
    const turno = libre ? (p.mueve === 'black' ? 'black' : 'white') : colorDeFen(p.fen);
    const custom = new Map<Key, string>();
    for (const [k, v] of Object.entries(p.resaltar ?? {})) custom.set(k as Key, v);
    for (const k of marcadas) custom.set(k as Key, (custom.get(k as Key) ? custom.get(k as Key) + ' ' : '') + 'marcada');
    const coordenadas = p.coordenadas ?? ajustes.coordenadas;
    const cambioCoordenadas = cg.current.state.coordinates !== coordenadas;
    // Premove: mientras piensa el rival, el jugador puede dejar una jugada anticipada.
    const esperandoRival = !!p.premover && !p.mueve && turno !== p.premover;
    cg.current.set({
      premovable: { enabled: !!p.premover },
      highlight: { lastMove: true, check: ajustes.marcarJaque, custom },
      fen: p.fen,
      orientation: p.orientacion ?? 'white',
      turnColor: turno,
      check: libre ? false : hayJaque(p.fen),
      lastMove: p.ultima,
      coordinates: coordenadas,
      viewOnly: false,
      movable: {
        free: false,
        color: esperandoRival ? p.premover : (p.mueve ?? undefined),
        dests: p.mueve ? (p.destinos ?? destinosDeFen(p.fen)) : new Map(),
      },
      drawable: { enabled: p.dibujable ?? true, autoShapes: p.formas ?? [] },
      selectable: { enabled: true },
    });
    if (cambioCoordenadas) cg.current.redrawAll();
    if (!p.premover) cg.current.cancelPremove();
    // Le volvió a tocar al jugador: si dejó un premove, se juega (chessground revisa que sea legal).
    else if (p.mueve === p.premover) setTimeout(() => cg.current?.playPremove(), 0);
    if (fenAnterior.current !== p.fen) {
      const antes = fenAnterior.current.split(' ')[0].replace(/[^a-zA-Z]/g, '').length;
      const despues = p.fen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length;
      sonar(despues < antes ? 'captura' : 'jugada');
      fenAnterior.current = p.fen;
    }
  }, [p.fen, p.orientacion, p.mueve, p.destinos, p.ultima, p.formas, p.rev, p.coordenadas, p.dibujable, p.resaltar, p.premover, marcadas, ajustes.marcarJaque, ajustes.coordenadas]);

  // Las casillas pintadas se borran al cambiar de posición.
  useEffect(() => setMarcadas((m) => m.size ? new Set() : m), [p.fen, p.rev]);

  const elegir = (pieza: string | null) => {
    const c = coronando;
    setCoronando(null);
    if (c && pieza) props.current.alMover?.(c.desde, c.hasta, pieza);
    else cg.current?.set({ fen: props.current.fen });
  };

  return (
    <div
      className="tablero"
      onPointerDown={(e) => {
        if (e.button === 0 && marcadas.size) setMarcadas(new Set());
      }}
    >
      <div ref={ref} className="tablero-cg" />
      {coronando && (
        <div className="coronacion" onClick={() => elegir(null)}>
          <div className="coronacion-caja" onClick={(e) => e.stopPropagation()}>
            <div className="coronacion-titulo">Coronar en…</div>
            <div className="coronacion-opciones">
              {(['q', 'r', 'b', 'n'] as const).map((t) => (
                <button key={t} className="coronacion-pieza" onClick={() => elegir(t)} title={{ q: 'Dama', r: 'Torre', b: 'Alfil', n: 'Caballo' }[t]}>
                  <span className={`pieza-img ${{ q: 'queen', r: 'rook', b: 'bishop', n: 'knight' }[t]} ${coronando.color}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
