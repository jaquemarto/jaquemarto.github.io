// Lista de cursos de aperturas (repertorio) con su progreso y los repasos pendientes.
import { CURSOS } from '../content/aperturas';
import { useProgreso } from '../store/progreso';
import { aprendidas, cantidadPendiente, lineasDe, pendientes } from '../data/repaso';
import Icono from '../components/Icono';
import Emblema from '../components/Emblema';

export default function Aperturas() {
  const p = useProgreso();
  const totalPend = cantidadPendiente(p);
  const grupos = [
    { titulo: 'Con blancas', cursos: CURSOS.filter((c) => c.color === 'white') },
    { titulo: 'Con negras', cursos: CURSOS.filter((c) => c.color === 'black') },
  ];
  return (
    <div>
      <header className="cabecera">
        <div>
          <h1>Aperturas</h1>
          <p style={{ maxWidth: 620 }}>Elegí un repertorio por color. Estudiá los planes de cada capítulo, practicá en el tablero y repasá las líneas de memoria.</p>
        </div>
        <div className="fila">
          <a className="boton" href="#/enciclopedia">
            <Icono nombre="enciclopedia" tam={16} /> Enciclopedia
          </a>
          <a className={`boton ${totalPend ? 'primario' : ''}`} href="#/aperturas/repaso">
            <Icono nombre="repaso" tam={16} /> {totalPend ? `Repasar ${totalPend}` : 'Sin repasos pendientes'}
          </a>
        </div>
      </header>
      {grupos.map((g) => (
        <section key={g.titulo} className="grupo-aperturas">
          <div className="titulo-seccion">
            <h2>{g.titulo}</h2>
            <span className="etiqueta">{g.cursos.length} cursos</span>
          </div>
          <div className="grilla-aperturas">
            {g.cursos.map((c) => {
              const lista = lineasDe(c);
              const hechas = aprendidas(p, lista);
              const pend = pendientes(p, lista).length;
              return (
                <a key={c.id} href={`#/aperturas/${c.id}`} className="tarjeta curso-apertura">
                  <Emblema curso={c} />
                  <div className="curso-apertura-texto">
                    <div className="fila" style={{ gap: 6 }}>
                      <span className={`etiqueta nivel-${c.nivel}`}>{c.nivel}</span>
                      {pend > 0 && <span className="etiqueta aviso">{pend} para repasar</span>}
                    </div>
                    <h3>{c.nombre.replace(/\s*\((blancas|negras)\)$/i, '')}</h3>
                    <p>{c.resumen}</p>
                    <div className="curso-apertura-pie">
                      <div className="barra">
                        <div style={{ width: `${(hechas / lista.length) * 100}%` }} />
                      </div>
                      <span>
                        {hechas}/{lista.length} líneas · {c.capitulos.length} {c.capitulos.length === 1 ? 'capítulo' : 'capítulos'}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
