// Nombres de todas las aperturas (≈3.900, de Lichess, dominio público).
// Se cargan una sola vez desde public/data/aperturas.json.
import { useEffect, useState } from 'react';
import { Chess } from 'chess.js';
import { epd, FEN_INICIAL } from '../chess/util';

export interface Apertura {
  eco: string;
  nombre: string; // en castellano
  original: string; // en inglés
  sans: string[];
  epd: string;
}

let promesa: Promise<Apertura[]> | null = null;
let porEpd: Map<string, Apertura> | null = null;

export function cargarAperturas(): Promise<Apertura[]> {
  promesa ??= fetch(new URL('data/aperturas.json', document.baseURI).href)
    .then((r) => r.json())
    .then((filas: [string, string, string, string, string][]) => {
      const lista = filas.map(([eco, nombre, original, sans, e]) => ({ eco, nombre, original, sans: sans.split(' '), epd: e }));
      porEpd = new Map();
      for (const a of lista) if (!porEpd.has(a.epd) || porEpd.get(a.epd)!.sans.length > a.sans.length) porEpd.set(a.epd, a);
      return lista;
    });
  return promesa;
}

/** Busca el nombre de la apertura más específica que aparece en una secuencia de jugadas. */
export function nombreDeSecuencia(sans: string[], fenInicial = FEN_INICIAL): Apertura | null {
  if (!porEpd) return null;
  const c = new Chess(fenInicial);
  let mejor: Apertura | null = null;
  for (const s of sans) {
    try {
      c.move(s);
    } catch {
      break;
    }
    const a = porEpd.get(epd(c.fen()));
    if (a) mejor = a;
  }
  return mejor;
}

export function nombreDeFen(fen: string): Apertura | null {
  return porEpd?.get(epd(fen)) ?? null;
}

/** Hook: nombre de la apertura de una partida (se actualiza a medida que se juega). */
export function useNombreApertura(sans: string[], fenInicial = FEN_INICIAL): Apertura | null {
  const [listo, setListo] = useState(!!porEpd);
  useEffect(() => {
    if (!porEpd) cargarAperturas().then(() => setListo(true));
  }, []);
  if (!listo || fenInicial !== FEN_INICIAL) return null;
  return nombreDeSecuencia(sans, fenInicial);
}
