// Glosario: todos los términos del curso, con buscador y enlace a la lección que los explica.
import { useMemo, useState } from 'react';
import Icono from '../components/Icono';
import { GLOSARIO } from '../content/glosario';
import { buscarLeccion } from '../content/curso';
import { useProgreso } from '../store/progreso';

/** Minúsculas y sin tildes, para buscar "peon" y encontrar "peón". */
const normal = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function Glosario() {
  const [busqueda, setBusqueda] = useState('');
  const p = useProgreso();

  const grupos = useMemo(() => {
    const q = normal(busqueda.trim());
    const lista = [...GLOSARIO]
      .sort((a, b) => normal(a.termino).localeCompare(normal(b.termino)))
      .filter((t) => !q || [t.termino, ...(t.otros ?? []), t.definicion].some((x) => normal(x).includes(q)));
    const porLetra = new Map<string, typeof lista>();
    for (const t of lista) {
      const letra = normal(t.termino)[0].toUpperCase();
      porLetra.set(letra, [...(porLetra.get(letra) ?? []), t]);
    }
    return [...porLetra.entries()];
  }, [busqueda]);

  const total = grupos.reduce((n, [, ts]) => n + ts.length, 0);

  return (
    <div className="pagina-flujo glosario">
      <header className="cabecera-flujo cabecera-glosario">
        <div>
          <h1>Glosario</h1>
          <p>Las palabras del ajedrez en un solo lugar. Cada término te lleva a la lección donde se explica con ejemplos.</p>
        </div>
        <label className="buscador-grande">
          <Icono nombre="buscar" tam={19} />
          <input type="search" placeholder="Clavada, oposición, gancho…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} aria-label="Buscar un término" />
        </label>
      </header>

      {!grupos.length && <p className="suave">Ningún término coincide con "{busqueda}".</p>}
      {!busqueda && (
        <nav className="letras-glosario" aria-label="Ir a la letra">
          {grupos.map(([letra]) => (
            <a key={letra} href={`#/glosario`} onClick={(e) => { e.preventDefault(); document.getElementById(`letra-${letra}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
              {letra}
            </a>
          ))}
        </nav>
      )}
      {busqueda && grupos.length > 0 && <p className="suave">{total} {total === 1 ? 'término' : 'términos'}</p>}

      <div className="grupos-flujo">
        {grupos.map(([letra, terminos]) => (
          <section key={letra} id={`letra-${letra}`} className="grupo-flujo grupo-glosario">
            <header>
              <h2>{letra}</h2>
            </header>
            <dl>
              {terminos.map((t) => {
                const l = t.leccion ? buscarLeccion(t.leccion) : undefined;
                const hecha = l && p.lecciones[l.leccion.id];
                return (
                  <div key={t.termino} className="termino">
                    <dt>
                      {t.termino}
                      {t.otros && <small> · {t.otros.join(', ')}</small>}
                    </dt>
                    <dd>
                      {t.definicion}
                      {l && (
                        <a className="enlace-leccion" href={`#/curso/${l.leccion.id}`}>
                          {hecha ? <Icono nombre="check" tam={14} /> : null} {l.leccion.titulo} →
                        </a>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
