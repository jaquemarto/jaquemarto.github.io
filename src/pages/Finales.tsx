// Finales para jugar contra el motor hasta cumplir el objetivo (mate, coronar, tablas o ganar).
import { useState } from 'react';
import { FINALES } from '../content/finales';
import JugarObjetivo, { TEXTO_OBJETIVO } from '../components/JugarObjetivo';
import Texto from '../components/Texto';
import { cambiarProgreso, sumarHoy, useProgreso } from '../store/progreso';
import { colorDeFen } from '../chess/util';
import { sonar } from '../chess/sonido';
import Icono from '../components/Icono';

export default function Finales({ id }: { id?: string }) {
  const p = useProgreso();
  const [intento, setIntento] = useState(0);
  const [resultado, setResultado] = useState<boolean | null>(null);
  const f = id ? FINALES.find((x) => x.id === id) : undefined;

  if (f) {
    const i = FINALES.indexOf(f);
    const sig = FINALES[i + 1];
    const terminar = (ok: boolean) => {
      setResultado(ok);
      cambiarProgreso((x) => {
        const r = (x.finales[f.id] ??= { fecha: '', intentos: 0 });
        r.intentos++;
        if (ok) r.fecha = new Date().toISOString();
      });
      if (ok) {
        sumarHoy('finales');
        sonar('fin');
      }
    };
    return (
      <div className="zona">
        <div className="zona-tablero">
          <JugarObjetivo
            key={`${f.id}-${intento}`}
            fen={f.fen}
            objetivo={f.objetivo}
            jugadas={f.jugadas}
            orientacion={colorDeFen(f.fen)}
            alTerminar={terminar}
          />
        </div>
        <div className="panel">
          <a href="#/finales" className="volver-panel">
            ← Finales
          </a>
          <div className={`tarjeta tarea-puzzle ${resultado === true ? 'bien' : resultado === false ? 'mal' : ''}`}>
            <div className="suave chico">
              {f.categoria} · {colorDeFen(f.fen) === 'white' ? 'jugás con blancas' : 'jugás con negras'}
            </div>
            <h2 style={{ marginTop: 4 }}>{f.titulo}</h2>
            <p>
              <b>{TEXTO_OBJETIVO[f.objetivo].replace('Objetivo: ', '').replace(/^./, (c) => c.toUpperCase())}</b>
              {f.jugadas ? ` en ${f.jugadas} jugadas o menos` : ''}.
            </p>
            <div className="suave" style={{ marginTop: 8, lineHeight: 1.5 }}>
              <Texto texto={f.texto} />
            </div>
            {resultado !== null && (
              <div className="acciones-tarea">
                {sig && resultado && (
                  <a className="boton primario" href={`#/finales/${sig.id}`}>
                    Siguiente final <Icono nombre="flecha" tam={16} />
                  </a>
                )}
                <button
                  className={`boton ${resultado ? '' : 'primario'}`}
                  onClick={() => {
                    setResultado(null);
                    setIntento(intento + 1);
                  }}
                >
                  <Icono nombre="repaso" tam={15} /> Otra vez
                </button>
                {sig && !resultado && (
                  <a className="enlace" href={`#/finales/${sig.id}`} style={{ alignSelf: 'center' }}>
                    Pasar al siguiente
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="tarjeta datos-final">
            <div>
              <small>Dificultad</small>
              <span className="dificultad">
                {[1, 2, 3].map((n) => (
                  <i key={n} className={n <= f.dificultad ? 'llena' : ''} />
                ))}
              </span>
            </div>
            <div>
              <small>Estado</small>
              <b>{p.finales[f.id]?.fecha ? 'Resuelto' : 'Sin resolver'}</b>
            </div>
            <div>
              <small>Intentos</small>
              <b>{p.finales[f.id]?.intentos ?? 0}</b>
            </div>
          </div>
          <p className="chico suave consejo-panel">El motor juega a máxima fuerza. Si te trabás, pedí una pista: la flecha muestra la mejor jugada.</p>
        </div>
      </div>
    );
  }

  const categorias = [...new Set(FINALES.map((x) => x.categoria))];
  const hechos = FINALES.filter((x) => p.finales[x.id]?.fecha).length;
  const proximo = FINALES.find((x) => !p.finales[x.id]?.fecha && !x.teorico);
  const objetivoCorto = (x: (typeof FINALES)[number]) => TEXTO_OBJETIVO[x.objetivo].replace('Objetivo: ', '');
  return (
    <div className="pagina-flujo">
      <header className="cabecera-flujo">
        <h1>Finales</h1>
        <p>
          Posiciones para jugar contra el motor a máxima fuerza. Si no sabés la técnica, primero mirá el módulo de finales del <a href="#/curso">curso</a>.
        </p>
      </header>

      {proximo ? (
        <a className="seguir-curso" href={`#/finales/${proximo.id}`}>
          <span className="seguir-curso-texto">
            <small>{hechos ? 'Seguís con' : 'Empezá por'} · {proximo.categoria}</small>
            <b>{proximo.titulo}</b>
            <span>{objetivoCorto(proximo)}</span>
          </span>
          <span className="boton primario grande">
            Jugar <Icono nombre="flecha" tam={18} />
          </span>
        </a>
      ) : (
        <div className="seguir-curso">
          <span className="seguir-curso-texto">
            <small>Todo resuelto</small>
            <b>¡Resolviste todos los finales!</b>
            <span>Repetilos cada tanto para no olvidarte la técnica.</span>
          </span>
        </div>
      )}

      <div className="avance-curso">
        <div className="barra">
          <div style={{ width: `${(hechos / FINALES.length) * 100}%` }} />
        </div>
        <span>
          <b>{hechos}</b> de {FINALES.length} resueltos
        </span>
      </div>

      <div className="grupos-flujo">
        {categorias.map((c) => {
          const lista = FINALES.filter((x) => x.categoria === c);
          const h = lista.filter((x) => p.finales[x.id]?.fecha).length;
          return (
            <section key={c} className="grupo-flujo">
              <header>
                <h2>{c}</h2>
                <span className="suave chico">
                  {h} de {lista.length}
                </span>
              </header>
              <ol className="lista-pasos">
                {lista.map((x) => {
                  const hecho = !!p.finales[x.id]?.fecha;
                  const esElProximo = proximo?.id === x.id;
                  return (
                    <li key={x.id}>
                      <a href={`#/finales/${x.id}`} className={`leccion-fila ${hecho ? 'hecha' : ''} ${esElProximo ? 'proxima' : ''}`}>
                        <span className="leccion-marca">{hecho ? <Icono nombre="check" tam={14} grosor={2.6} /> : <Icono nombre="finales" tam={14} />}</span>
                        <span className="leccion-texto">
                          <b>{x.titulo}</b>
                          <span>
                            {objetivoCorto(x)}
                            {x.teorico ? ' · para expertos' : ''}
                          </span>
                        </span>
                        <span className="dificultad" title={`Dificultad ${x.dificultad} de 3`} aria-label={`Dificultad ${x.dificultad} de 3`}>
                          {[1, 2, 3].map((n) => (
                            <i key={n} className={n <= x.dificultad ? 'llena' : ''} />
                          ))}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
