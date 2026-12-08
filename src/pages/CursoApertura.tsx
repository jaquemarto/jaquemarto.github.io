import { useMemo, useState } from 'react';
import Tablero from '../chess/Board';
import { leerLinea } from '../chess/lineas';
import { textoJugadas } from '../chess/util';
import Texto from '../components/Texto';
import { buscarCurso } from '../content/aperturas';
import type { CursoApertura } from '../content/tipos';
import { aprendidas, cuando, lineasDe, nuevas, pendientes, type LineaRef } from '../data/repaso';
import { ir, parametros } from '../router';
import { useProgreso } from '../store/progreso';
import PracticaApertura, { type ModoPractica } from './PracticaApertura';
import RetoDeApertura from './RetoDeApertura';
import { RETOS } from '../content/aperturas/retos';
import './apertura.css';

interface Serie {
  lineas: LineaRef[];
  indice: number;
  modo: ModoPractica;
}

function mezclar(lineas: LineaRef[]) {
  const orden = [...lineas];
  for (let i = orden.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  return orden;
}

const ETIQUETAS = { clave: 'Clave', trampa: 'Trampa', rara: 'Rara' };

export default function CursoAperturaPagina({ id, lineaId, extras = [] }: { id: string; lineaId?: string; extras?: LineaRef[] }) {
  const p = useProgreso();
  const curso = buscarCurso(id);
  const repasoGeneral = id === 'repaso';
  const lista = useMemo(() => curso ? lineasDe(curso) : [], [curso]);
  const [serie, setSerie] = useState<Serie | null>(() => {
    if (repasoGeneral) {
      const lineas = [...pendientes(p), ...pendientes(p, extras)];
      return lineas.length ? { lineas, indice: 0, modo: 'repasar' } : null;
    }
    const linea = lista.find((l) => l.linea.id === lineaId);
    if (!linea) return null;
    const modo = parametros().get('modo');
    return { lineas: [linea], indice: 0, modo: modo === 'ver' || modo === 'repasar' ? modo : 'aprender' };
  });

  function salir() {
    if (repasoGeneral) ir('aperturas');
    else if (lineaId) ir('aperturas/' + id);
    else {
      setSerie(null);
      window.scrollTo(0, 0);
    }
  }

  const reto = RETOS[id];
  if (curso && reto && parametros().get('reto') === 'plan') return <RetoDeApertura curso={curso} reto={reto} />;

  if (serie) {
    const actual = serie.lineas[serie.indice];
    return <PracticaApertura key={actual.clave} actual={actual} modoInicial={serie.modo} numero={serie.indice + 1}
      cantidad={serie.lineas.length} repasoGeneral={repasoGeneral} alSalir={salir}
      alSiguiente={() => {
        if (serie.indice + 1 < serie.lineas.length) setSerie({ ...serie, indice: serie.indice + 1 });
      }} />;
  }

  if (repasoGeneral) return (
    <section className="estudio-apertura repaso-vacio">
      <h1>Estás al día</h1>
      <p>Las líneas van a aparecer acá cuando llegue su próximo repaso.</p>
      <a className="accion-estudio" href="#/aperturas">Volver a aperturas</a>
    </section>
  );
  if (!curso || lineaId) return <p>Ese {lineaId ? 'enlace de práctica' : 'curso'} no está en el repertorio. <a href="#/aperturas">Volver a aperturas</a></p>;
  return <Portada curso={curso} lista={lista} alEmpezar={(lineas, modo) => setSerie({ lineas, modo, indice: 0 })} />;
}

function Portada({ curso, lista, alEmpezar }: {
  curso: CursoApertura;
  lista: LineaRef[];
  alEmpezar: (lineas: LineaRef[], modo: ModoPractica) => void;
}) {
  const p = useProgreso();
  const pend = pendientes(p, lista);
  const sinAprender = nuevas(p, lista);
  const hechas = aprendidas(p, lista);
  const paraMezclar = lista.filter(l => p.aperturas[l.clave]?.caja);
  const muestra = useMemo(() => leerLinea(lista[0].linea.pgn).jugadas.slice(0, 6), [lista]);
  const color = curso.color === 'white' ? 'blancas' : 'negras';
  const proxima = sinAprender[0];
  const tanda = proxima ? sinAprender.filter(l => l.capitulo.id === proxima.capitulo.id).slice(0, 5) : lista.slice(0, 5);
  const reto = RETOS[curso.id];
  const titulo = curso.nombre.replace(/\s+\((blancas|negras)\)$/, '');

  // Capítulo abierto: el de la próxima línea nueva (o el primero).
  const capituloActual = proxima?.capitulo.id ?? curso.capitulos[0]?.id;
  const debeRepasar = new Set(pend.map((l) => l.clave));

  return (
    <article className="estudio-apertura portada-apertura pagina-flujo">
      <a className="volver-apertura" href="#/aperturas">← Aperturas</a>

      {/* Portada: qué es, un solo botón principal y cuánto llevás */}
      <header className="portada-curso">
        <div className="portada-texto">
          <p className="color-repertorio"><i className={`ficha-bando ${curso.color}`} aria-hidden="true" /> Repertorio con {color}</p>
          <h1>{titulo}</h1>
          <p className="resumen-curso">{curso.resumen}</p>
          <div className="acciones-portada">
            {pend.length > 0 ? (
              <button className="accion-estudio" onClick={() => alEmpezar(pend, 'repasar')}>
                Repasar {pend.length} {pend.length === 1 ? 'línea' : 'líneas'} <span aria-hidden="true">→</span>
              </button>
            ) : (
              <button className="accion-estudio" onClick={() => alEmpezar(tanda, proxima ? 'ver' : 'repasar')}>
                {proxima ? `Aprender: ${proxima.linea.nombre}` : 'Practicar de memoria'} <span aria-hidden="true">→</span>
              </button>
            )}
            {pend.length === 0 && !proxima && paraMezclar.length > 1 && (
              <button className="accion-secundaria" onClick={() => alEmpezar(mezclar(paraMezclar).slice(0, 5), 'repasar')}>Mezclar {Math.min(paraMezclar.length, 5)} al azar</button>
            )}
          </div>
          <div className="avance-portada">
            <progress aria-label="Líneas aprendidas" max={lista.length} value={hechas} />
            <span>{hechas} de {lista.length} líneas aprendidas</span>
          </div>
        </div>
        <figure className="diagrama-curso" aria-label="Primeras jugadas de la línea principal">
          <div aria-hidden="true"><Tablero fen={muestra[muestra.length - 1].fenDespues} orientacion={curso.color} dibujable={false} coordenadas={false} /></div>
          <figcaption>{textoJugadas(muestra.map((j) => j.san))}</figcaption>
        </figure>
      </header>

      {/* Las líneas, capítulo por capítulo: una sola acción por capítulo y por línea */}
      <div className="cabeza-capitulos">
        <h2 className="titulo-capitulos">Qué vas a aprender</h2>
        <p>Andá capítulo por capítulo. Cada línea se aprende una vez y después la repasás de memoria.</p>
      </div>
      <div className="lista-capitulos">
        {curso.capitulos.map((cap, i) => {
          const lineas = lista.filter(l => l.capitulo.id === cap.id);
          const sabidas = lineas.filter(l => p.aperturas[l.clave]?.caja).length;
          const completo = sabidas === lineas.length;
          const nuevasCap = lineas.filter(l => !p.aperturas[l.clave]?.caja);
          return <details key={cap.id} className={`capitulo-repertorio ${completo ? 'completo' : ''}`} open={cap.id === capituloActual}>
            <summary>
              <span className="numero-capitulo">{completo ? '✓' : i + 1}</span>
              <span className="nombre-capitulo-portada">
                <b>{cap.nombre}</b>
                <small>{sabidas} de {lineas.length} {lineas.length === 1 ? 'línea aprendida' : 'líneas aprendidas'}</small>
              </span>
            </summary>
            <div className="cuerpo-capitulo">
              <p className="intro-capitulo">{cap.intro}</p>
              <ul className="lineas-capitulo">
                {lineas.map((l) => {
                  const t = p.aperturas[l.clave];
                  const ruta = `#/aperturas/${curso.id}/${l.linea.id}`;
                  const estado = debeRepasar.has(l.clave) ? 'repasar' : t?.caja ? 'sabida' : 'nueva';
                  return (
                    <li key={l.clave} className={`variante-curso ${estado}`}>
                      <a href={ruta + '?modo=ver'} className="nombre-variante" title="Ver la línea">
                        {l.linea.nombre}
                        {l.linea.etiqueta && <small>{ETIQUETAS[l.linea.etiqueta]}</small>}
                      </a>
                      <span className={`estado-linea ${estado}`} title={t?.caja ? `Próximo repaso ${cuando(t.proxima)}` : undefined}>
                        {estado === 'repasar' ? 'Repasar hoy' : estado === 'sabida' ? 'Aprendida' : 'Nueva'}
                      </span>
                      <a className="entrenar-variante" href={t?.caja ? ruta + '?modo=repasar' : ruta}
                        aria-label={`${t?.caja ? 'Repasar' : 'Aprender'} ${l.linea.nombre}`}>
                        {t?.caja ? 'Repasar' : 'Aprender'} <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              {lineas.length > 1 && (
                <button className="enlace-estudio" onClick={() => (nuevasCap.length ? alEmpezar(nuevasCap, 'ver') : alEmpezar(lineas, 'repasar'))}>
                  {nuevasCap.length ? `Aprender las ${nuevasCap.length} nuevas de este capítulo seguidas` : 'Repasar todo el capítulo'} →
                </button>
              )}
            </div>
          </details>;
        })}
      </div>

      {/* Para profundizar: fuera del camino principal */}
      <div className="extras-apertura">
        <section className="tarjeta">
          <h2>Ideas clave</h2>
          <ul>{curso.ideas.map((idea) => <li key={idea}><Texto texto={idea} /></li>)}</ul>
        </section>
        {reto && <section className="tarjeta entrada-reto">
          <h2>Reto: elegí el plan</h2>
          <p>Resolvé una posición de esta apertura y jugala contra el bot.</p>
          <a className="accion-secundaria" href={`#/aperturas/${curso.id}?reto=plan`}>
            {p.aperturasPlanes[curso.id] ? 'Repetir el reto' : 'Probar el reto'} →
          </a>
        </section>}
      </div>
    </article>
  );
}
