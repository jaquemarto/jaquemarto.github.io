// Índice del curso como un camino: arriba la próxima lección (un solo botón),
// abajo los módulos en orden. Solo se abre el módulo en el que estás; los demás quedan en una línea.
import { useState } from 'react';
import { MODULOS, TODAS_LAS_LECCIONES } from '../content/curso';
import { useProgreso } from '../store/progreso';
import Icono from '../components/Icono';

export default function Curso() {
  const p = useProgreso();
  const total = TODAS_LAS_LECCIONES.length;
  const hechas = TODAS_LAS_LECCIONES.filter((x) => p.lecciones[x.leccion.id]).length;
  const proxima = TODAS_LAS_LECCIONES.find((x) => !p.lecciones[x.leccion.id]);
  const moduloActual = proxima?.modulo.id ?? null;
  const [abiertos, setAbiertos] = useState<Set<string>>(() => new Set(moduloActual ? [moduloActual] : []));
  const alternar = (id: string) =>
    setAbiertos((a) => {
      const n = new Set(a);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const numModulo = proxima ? MODULOS.findIndex((m) => m.id === proxima.modulo.id) + 1 : 0;
  const numLeccion = proxima ? proxima.modulo.lecciones.findIndex((l) => l.id === proxima.leccion.id) + 1 : 0;

  return (
    <div className="pagina-flujo">
      <header className="cabecera-flujo">
        <h1>Curso</h1>
        <p>De no saber mover las piezas a jugar con un plan. Andá en orden: cada módulo usa lo anterior.</p>
      </header>

      {proxima ? (
        <a className="seguir-curso" href={`#/curso/${proxima.leccion.id}`}>
          <span className="seguir-curso-texto">
            <small>
              {hechas ? 'Seguís con' : 'Empezá por'} · Módulo {numModulo}, lección {numLeccion}
            </small>
            <b>{proxima.leccion.titulo}</b>
            <span>{proxima.leccion.resumen}</span>
          </span>
          <span className="boton primario grande">
            {hechas ? 'Seguir' : 'Empezar'} <Icono nombre="flecha" tam={18} />
          </span>
        </a>
      ) : (
        <div className="seguir-curso">
          <span className="seguir-curso-texto">
            <small>Curso completo</small>
            <b>¡Terminaste todas las lecciones!</b>
            <span>Podés repasar cualquiera cuando quieras.</span>
          </span>
        </div>
      )}

      <div className="avance-curso">
        <div className="barra">
          <div style={{ width: `${(hechas / total) * 100}%` }} />
        </div>
        <span>
          <b>{hechas}</b> de {total} lecciones
        </span>
      </div>

      <ol className="camino">
        {MODULOS.map((m, n) => {
          const h = m.lecciones.filter((l) => p.lecciones[l.id]).length;
          const completo = h === m.lecciones.length;
          const actual = m.id === moduloActual;
          const abierto = abiertos.has(m.id);
          return (
            <li key={m.id} className={`paso-camino ${completo ? 'completo' : ''} ${actual ? 'actual' : ''} ${abierto ? 'abierto' : ''}`}>
              <button className="paso-cabeza" onClick={() => alternar(m.id)} aria-expanded={abierto}>
                <span className="paso-numero">{completo ? <Icono nombre="check" tam={18} grosor={2.4} /> : n + 1}</span>
                <span className="paso-titulo">
                  <b>{m.titulo.replace(/^\d+\.\s*/, '')}</b>
                  <small>
                    {actual ? 'Estás acá · ' : ''}
                    {h} de {m.lecciones.length} lecciones
                  </small>
                </span>
                <span className="etiqueta paso-nivel">{m.nivel}</span>
                <span className="paso-flecha" aria-hidden="true">
                  <Icono nombre="derecha" tam={16} />
                </span>
              </button>
              {abierto && (
                <div className="paso-cuerpo">
                  <p className="paso-descripcion">{m.descripcion}</p>
                  <ol className="lista-pasos">
                    {m.lecciones.map((l, i) => {
                      const hecha = !!p.lecciones[l.id];
                      const esLaProxima = proxima?.leccion.id === l.id;
                      return (
                        <li key={l.id}>
                          <a href={`#/curso/${l.id}`} className={`leccion-fila ${hecha ? 'hecha' : ''} ${esLaProxima ? 'proxima' : ''}`}>
                            <span className="leccion-marca">{hecha ? <Icono nombre="check" tam={14} grosor={2.6} /> : i + 1}</span>
                            <span className="leccion-texto">
                              <b>{l.titulo}</b>
                              <span>{l.resumen}</span>
                            </span>
                            {esLaProxima ? (
                              <span className="leccion-seguir">
                                Seguir <Icono nombre="flecha" tam={14} />
                              </span>
                            ) : (
                              <span className="leccion-ir" aria-hidden="true">
                                <Icono nombre="derecha" tam={15} />
                              </span>
                            )}
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
