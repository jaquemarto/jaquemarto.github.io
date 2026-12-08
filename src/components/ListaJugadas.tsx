// Lista de jugadas en dos columnas (blancas / negras), con clic para ir a una posición.
import { useEffect, useRef, type ReactNode } from 'react';
import { figurita } from '../chess/util';

export type MarcaJugada = '??' | '?' | '?!' | undefined;

interface Props {
  sans: string[];
  /** Índice de la jugada que se está mirando (−1 = posición inicial). */
  actual: number;
  alElegir?: (i: number) => void;
  /** Si la partida empezó con negras moviendo. */
  empiezanNegras?: boolean;
  numeroInicial?: number;
  marcas?: MarcaJugada[];
}

const CLASE: Record<string, string> = { '??': 'm-blunder', '?': 'm-error', '?!': 'm-impreciso' };

export default function ListaJugadas({ sans, actual, alElegir, empiezanNegras, numeroInicial = 1, marcas }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector('.actual') as HTMLElement | null;
    if (el && ref.current) ref.current.scrollTop = el.offsetTop - ref.current.offsetTop - 80;
  }, [actual, sans.length]);

  const celdas: ReactNode[] = [];
  const lista = empiezanNegras ? [null, ...sans] : sans;
  for (let i = 0; i < lista.length; i += 2) {
    const n = numeroInicial + i / 2;
    celdas.push(<div key={'n' + i} className="num">{n}.</div>);
    for (const j of [i, i + 1]) {
      const s = lista[j];
      const idx = empiezanNegras ? j - 1 : j;
      if (s === undefined) celdas.push(<div key={'v' + j} />);
      else if (s === null) celdas.push(<div key={'v' + j} className="mov">…</div>);
      else {
        const marca = marcas?.[idx];
        const clase = `mov ${idx === actual ? 'actual' : ''}`;
        const contenido = (
          <>
            {figurita(s)}
            {marca && <span className={`marca-error ${CLASE[marca]}`}>{marca}</span>}
          </>
        );
        celdas.push(
          alElegir ? (
            <button key={'m' + j} className={clase} onClick={() => alElegir(idx)} aria-current={idx === actual ? 'step' : undefined}>
              {contenido}
            </button>
          ) : <div key={'m' + j} className={clase}>{contenido}</div>,
        );
      }
    }
  }
  return (
    <div className="jugadas" ref={ref}>
      {celdas.length ? celdas : <div className="suave chico" style={{ gridColumn: '1 / -1', padding: 6 }}>Todavía no hay jugadas.</div>}
    </div>
  );
}
