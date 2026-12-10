// Texto de las lecciones con un formato mínimo, pensado para leer rápido:
//
//   **negrita**, *cursiva* y jugadas entre corchetes [Nf3] (se muestran como fichas con figuritas).
//   Párrafos separados por una línea en blanco. El primero se muestra como "idea principal".
//   Listas con "- ":
//     - **1. Título**: detalle   → pasos numerados (línea de tiempo)
//     - **Término**: definición  → término arriba y definición debajo
//     - cualquier otra cosa      → ítem simple
//   Recuadros:
//     "> texto"                  → recuadro "Clave"
//     "Cuidado: …" / "Ojo: …"    → recuadro de advertencia
//     "Regla …: …"               → recuadro "Clave"
//   El párrafo que cierra un texto justo después de una lista se muestra como conclusión.
import { Fragment, type ReactNode } from 'react';
import { figurita } from '../chess/util';

function enLinea(t: string): ReactNode[] {
  const partes = t.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\])/g);
  return partes.map((s, i) => {
    if (s.startsWith('**') && s.endsWith('**') && s.length > 4) return <strong key={i}>{s.slice(2, -2)}</strong>;
    if (s.startsWith('*') && s.endsWith('*') && s.length > 2) return <em key={i}>{s.slice(1, -1)}</em>;
    if (s.startsWith('[') && s.endsWith(']')) {
      const jugadas = s
        .slice(1, -1)
        .split(' ')
        .filter(Boolean)
        .map((j) => j.replace(/^(\d+\.+)?(.*)$/, (_, n = '', san) => n + figurita(san)));
      // Una o dos jugadas van juntas en una ficha. Una secuencia larga puede cortarse
      // entre jugada y jugada (si no, se sale de la tarjeta).
      if (jugadas.length <= 2) return <span key={i} className="ficha-jugada">{jugadas.join(' ')}</span>;
      return (
        <span key={i} className="ficha-jugada secuencia">
          {jugadas.map((j, k) => (
            <Fragment key={k}>
              {k > 0 && ' '}
              <span className="j">{j}</span>
            </Fragment>
          ))}
        </span>
      );
    }
    return <Fragment key={i}>{s}</Fragment>;
  });
}

/** Primera letra en mayúscula (el detalle de un ítem pasa a ser una oración propia). */
function mayuscula(t: string): string {
  return t.replace(/^([¿¡"(]*)([a-záéíóúñ])/, (_, p: string, l: string) => p + l.toUpperCase());
}

// **1. Título** (aclaración): detalle   ·   **Término** (*otro nombre*): definición
const ITEM = /^\*\*(?:(\d+)\.\s+)?([^*]+?)\*\*\s*(\([^)]*\))?\s*(:?)\s*(.*)$/;

type Item =
  | { tipo: 'simple'; texto: string }
  | { tipo: 'termino'; num?: string; titulo: string; aclaracion?: string; detalle: string };

function leerItem(t: string): Item {
  const m = t.match(ITEM);
  // Solo separamos título y detalle si es un paso numerado o si la negrita termina en ":"
  // ("**Comer** la pieza que da jaque" es una oración y queda entera).
  if (!m || (!m[1] && m[4] !== ':')) return { tipo: 'simple', texto: t };
  return { tipo: 'termino', num: m[1], titulo: m[2].trim(), aclaracion: m[3], detalle: mayuscula(m[5].trim()) };
}

function Cabeza({ it }: { it: Extract<Item, { tipo: 'termino' }> }) {
  return (
    <>
      <strong className="titulo">{enLinea(it.titulo)}</strong>
      {it.aclaracion && <span className="aclaracion"> {enLinea(it.aclaracion)}</span>}
      {it.detalle && <span className="detalle">{enLinea(it.detalle)}</span>}
    </>
  );
}

function Lista({ items }: { items: Item[] }) {
  if (items.some((it) => it.tipo === 'termino' && it.num)) {
    return (
      <ol className="txt-pasos">
        {items.map((it, j) => (
          <li key={j}>
            <span className="num">{it.tipo === 'termino' && it.num ? it.num : j + 1}</span>
            <div>{it.tipo === 'termino' ? <Cabeza it={it} /> : enLinea(it.texto)}</div>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="txt-lista">
      {items.map((it, j) => (
        <li key={j} className={it.tipo === 'termino' ? 'con-termino' : undefined}>
          {it.tipo === 'termino' ? <Cabeza it={it} /> : enLinea(it.texto)}
        </li>
      ))}
    </ul>
  );
}

function Recuadro({ tipo, etiqueta, texto }: { tipo: 'clave' | 'advertencia'; etiqueta: string; texto: string }) {
  return (
    <aside className={`txt-recuadro ${tipo}`}>
      <span className="txt-etiqueta">{etiqueta}</span>
      <p>{enLinea(mayuscula(texto))}</p>
    </aside>
  );
}

const ADVERTENCIA = /^(?:\*\*)?(Cuidado|Ojo|Atención)(?:\*\*)?:\s*/;
const CLAVE = /^(?:\*\*)?(Regla[^:*]{0,25}|Clave|Idea clave|Truco)(?:\*\*)?:\s*/;

export default function Texto({ texto, enUnaLinea = false }: { texto: string; enUnaLinea?: boolean }) {
  if (enUnaLinea) return <>{enLinea(texto)}</>;
  const bloques = texto.trim().split(/\n\s*\n/);
  const esLista = (b: string) => b.split('\n').every((l) => l.trim().startsWith('- '));
  return (
    <div className="txt">
      {bloques.map((b, i) => {
        const lineas = b.split('\n').map((l) => l.trim());
        if (esLista(b)) return <Lista key={i} items={lineas.map((l) => leerItem(l.slice(2)))} />;
        if (lineas.every((l) => l.startsWith('>')))
          return <Recuadro key={i} tipo="clave" etiqueta="Clave" texto={lineas.map((l) => l.replace(/^>\s?/, '')).join(' ')} />;
        const t = lineas.join(' ');
        const adv = t.match(ADVERTENCIA);
        if (adv) return <Recuadro key={i} tipo="advertencia" etiqueta={adv[1]} texto={t.slice(adv[0].length)} />;
        const cla = t.match(CLAVE);
        if (cla) return <Recuadro key={i} tipo="clave" etiqueta={cla[1]} texto={t.slice(cla[0].length)} />;
        const entrada = i === 0 && bloques.length > 1;
        const cierre = i > 0 && i === bloques.length - 1 && esLista(bloques[i - 1]);
        return (
          <p key={i} className={entrada ? 'txt-entrada' : cierre ? 'txt-cierre' : undefined}>
            {enLinea(t)}
          </p>
        );
      })}
    </div>
  );
}
