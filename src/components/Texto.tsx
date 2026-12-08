// Texto de las lecciones con un formato mínimo:
// **negrita**, *cursiva*, párrafos separados por línea en blanco, listas con "- ",
// y jugadas entre corchetes [Nf3] que se muestran con figuritas.
import { Fragment, type ReactNode } from 'react';
import { figurita } from '../chess/util';

function enLinea(t: string): ReactNode[] {
  const partes = t.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\])/g);
  return partes.map((s, i) => {
    if (s.startsWith('**')) return <strong key={i}>{s.slice(2, -2)}</strong>;
    if (s.startsWith('*') && s.length > 2) return <em key={i}>{s.slice(1, -1)}</em>;
    if (s.startsWith('[') && s.endsWith(']'))
      return (
        <b key={i} style={{ whiteSpace: 'nowrap' }}>
          {s
            .slice(1, -1)
            .split(' ')
            .map((j) => j.replace(/^(\d+\.+)?(.*)$/, (_, n = '', san) => n + figurita(san)))
            .join(' ')}
        </b>
      );
    return <Fragment key={i}>{s}</Fragment>;
  });
}

export default function Texto({ texto, enUnaLinea = false }: { texto: string; enUnaLinea?: boolean }) {
  if (enUnaLinea) return <>{enLinea(texto)}</>;
  const bloques = texto.trim().split(/\n\s*\n/);
  return (
    <>
      {bloques.map((b, i) => {
        const lineas = b.split('\n');
        if (lineas.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={i} style={{ margin: '0 0 0.8em', paddingLeft: 20 }}>
              {lineas.map((l, j) => (
                <li key={j}>{enLinea(l.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{enLinea(b.replace(/\n/g, ' '))}</p>;
      })}
    </>
  );
}
