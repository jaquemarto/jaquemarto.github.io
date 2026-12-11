// Reproductor de una lección: pasos de texto, ejercicios, preguntas y partidas contra el motor.
import { useState } from 'react';
import Tablero, { flechas } from '../chess/Board';
import Secuencia from '../components/Secuencia';
import Estrellas from '../components/Estrellas';
import JugarObjetivo from '../components/JugarObjetivo';
import Texto from '../components/Texto';
import Ejemplos from '../components/Ejemplos';
import Ilustracion from '../components/Ilustracion';
import { buscarLeccion, siguienteLeccion } from '../content/curso';
import { cambiarProgreso, sumarHoy, useProgreso } from '../store/progreso';
import { NOMBRE_TEMA } from '../data/temas';
import { ir } from '../router';
import type { Paso } from '../content/tipos';
import { sonar } from '../chess/sonido';
import Icono from '../components/Icono';

const TABLERO_VACIO = '8/8/8/8/8/8/8/8 w - - 0 1';

export default function LeccionPagina({ id }: { id: string }) {
  const encontrada = buscarLeccion(id);
  const p = useProgreso();
  const [i, setI] = useState(0);
  const [hecho, setHecho] = useState<Record<number, boolean>>({});
  const [intento, setIntento] = useState(0);
  const [respuesta, setRespuesta] = useState<number | null>(null);
  const [casillaTocada, setCasillaTocada] = useState<{ k: string; ok: boolean } | null>(null);
  const [terminada, setTerminada] = useState(false);
  // Las opciones de las preguntas se muestran mezcladas (en el contenido la correcta suele ir primera).
  const [semilla] = useState(() => Math.floor(Math.random() * 1e9));

  if (!encontrada) return <p>No encontré esa lección. <a href="#/curso">Volver al curso</a></p>;
  const { leccion, modulo } = encontrada;
  const paso = leccion.pasos[i];
  const siguiente = siguienteLeccion(id);
  const yaCompletada = !!p.lecciones[id];
  // Una lección ya completada se puede repasar libremente: todos sus pasos cuentan como hechos.
  const completo = paso.tipo === 'texto' || hecho[i] || yaCompletada;

  function marcar(ok: boolean) {
    if (ok) setHecho((h) => ({ ...h, [i]: true }));
  }

  function avanzar() {
    if (i + 1 < leccion.pasos.length) {
      setI(i + 1);
      setIntento(0);
      setRespuesta(null);
      setCasillaTocada(null);
      window.scrollTo(0, 0);
    } else {
      if (!yaCompletada) {
        cambiarProgreso((x) => {
          x.lecciones[id] = { fecha: new Date().toISOString() };
        });
        sumarHoy('lecciones');
      }
      sonar('fin');
      setTerminada(true);
    }
  }

  function irAPaso(k: number) {
    setI(k);
    setIntento(0);
    setRespuesta(null);
    setCasillaTocada(null);
  }

  function volver() {
    if (i > 0) irAPaso(i - 1);
  }

  if (terminada) {
    return (
      <div style={{ maxWidth: 680 }}>
        <div className="tarjeta" style={{ textAlign: 'center', padding: 32 }}>
          <div style={{ display: 'grid', placeItems: 'center', width: 72, height: 72, margin: '0 auto 6px', borderRadius: '50%', background: 'var(--resalte)', color: '#1d1d1f' }}><Icono nombre="trofeo" tam={36} /></div>
          <h1>¡Lección completada!</h1>
          <p className="suave">{leccion.titulo}</p>
          {leccion.practica?.length ? (
            <div style={{ margin: '18px 0' }}>
              <p>
                <b>Ahora fijalo con práctica real:</b>
              </p>
              <div className="fila" style={{ justifyContent: 'center' }}>
                {leccion.practica.map((t) => (
                  <a key={t} className="boton" href={`#/tactica?tema=${t}`}>
                    <Icono nombre="tactica" tam={15} /> Puzzles: {NOMBRE_TEMA[t] ?? t}
                  </a>
                ))}
              </div>
            </div>
          ) : null}
          <div className="fila" style={{ justifyContent: 'center', marginTop: 14 }}>
            {siguiente ? (
              <button className="boton primario" onClick={() => ir(`curso/${siguiente.id}`)}>
                Siguiente: {siguiente.titulo} →
              </button>
            ) : null}
            <button className="boton" onClick={() => ir('curso')}>
              Volver al curso
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="cabecera-zona" style={{ marginBottom: 12, alignItems: 'flex-end' }}>
        <div>
          <a href="#/curso" className="volver-panel" style={{ margin: 0 }}>
            ← {modulo.titulo}
          </a>
          <h1 style={{ marginTop: 6 }}>{leccion.titulo}</h1>
        </div>
        {yaCompletada && <span className="etiqueta bien">✓ Completada</span>}
      </div>
      <div className="pasos-indicador" style={{ marginBottom: 20, maxWidth: 1124, marginInline: 'auto' }}>
        {leccion.pasos.map((_, k) =>
          yaCompletada ? (
            <button key={k} type="button" className={k === i ? 'actual' : 'hecho'} onClick={() => irAPaso(k)} aria-label={`Ir al paso ${k + 1}`} />
          ) : (
            <span key={k} className={k < i ? 'hecho' : k === i ? 'actual' : ''} />
          ),
        )}
      </div>
      <div className="zona">
        <div className="zona-tablero">
          <VistaPaso key={`${id}-${i}-${intento}`} paso={paso} resuelto={!!hecho[i]} alTerminar={marcar} respuesta={respuesta} alTocar={(k) => {
            if (paso.tipo !== 'casilla' || hecho[i]) return;
            const ok = paso.correctas.includes(k);
            setCasillaTocada({ k, ok });
            sonar(ok ? 'bien' : 'mal');
            if (ok) marcar(true);
          }} casillaTocada={casillaTocada} />
        </div>
        <div className="panel">
          <div className="tarjeta texto-leccion">
            {paso.tipo === 'texto' && paso.titulo && <h2>{paso.titulo}</h2>}
            <Texto texto={paso.texto} />
            {paso.tipo === 'jugada' && hecho[i] && paso.explicacion && (
              <div className="aviso-caja bien">
                <Texto texto={paso.explicacion} />
              </div>
            )}
            {paso.tipo === 'jugada' && !hecho[i] && paso.pista && (
              <details className="chico suave">
                <summary>Pista</summary>
                {paso.pista}
              </details>
            )}
            {paso.tipo === 'jugar' && paso.pista && (
              <details className="chico suave">
                <summary>Pista</summary>
                {paso.pista}
              </details>
            )}
            {paso.tipo === 'casilla' && casillaTocada && (
              <div className={`aviso-caja ${casillaTocada.ok ? 'bien' : 'mal'}`}>
                {casillaTocada.ok ? `¡Sí! ${paso.explicacion ?? ''}` : `Esa es ${casillaTocada.k}. Probá otra vez.`}
              </div>
            )}
            {paso.tipo === 'pregunta' && (
              <div className="opciones" style={{ marginTop: 10 }}>
                {mezclar(paso.opciones.length, semilla + i * 7919).map((k) => ({ k, o: paso.opciones[k] })).map(({ k, o }) => (
                  <button
                    key={k}
                    className={`boton opcion ${respuesta !== null && k === paso.correcta && hecho[i] ? 'correcta' : ''} ${respuesta === k && k !== paso.correcta ? 'incorrecta' : ''}`}
                    onClick={() => {
                      if (hecho[i]) return;
                      setRespuesta(k);
                      const ok = k === paso.correcta;
                      sonar(ok ? 'bien' : 'mal');
                      if (ok) marcar(true);
                    }}
                  >
                    {o}
                  </button>
                ))}
                {respuesta !== null && (
                  <div className={`aviso-caja ${respuesta === paso.correcta ? 'bien' : 'mal'}`}>
                    {respuesta === paso.correcta ? <Texto texto={paso.explicacion} /> : 'No es esa. Pensalo de nuevo.'}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="fila">
            <button className="boton" onClick={volver} disabled={i === 0}>
              ← Anterior
            </button>
            <button className="boton primario" onClick={avanzar} disabled={!completo}>
              {i + 1 < leccion.pasos.length ? 'Siguiente →' : 'Terminar lección ✓'}
            </button>
            {paso.tipo !== 'texto' && paso.tipo !== 'pregunta' && paso.tipo !== 'casilla' && (
              <button className="boton" onClick={() => { setIntento((n) => n + 1); setHecho((h) => ({ ...h, [i]: false })); }}>
                <Icono nombre="repaso" tam={15} /> Repetir
              </button>
            )}
            {!completo && (
              <button className="boton chico" style={{ marginLeft: 'auto' }} onClick={() => marcar(true)} title="Pasar sin resolver">
                Saltar
              </button>
            )}
          </div>
          <p className="chico suave">
            Paso {i + 1} de {leccion.pasos.length}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Un orden de 0..n-1 mezclado, siempre el mismo para la misma semilla. */
function mezclar(n: number, semilla: number): number[] {
  const orden = Array.from({ length: n }, (_, k) => k);
  let x = semilla >>> 0 || 1;
  for (let k = n - 1; k > 0; k--) {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    const j = (x >>> 16) % (k + 1);
    [orden[k], orden[j]] = [orden[j], orden[k]];
  }
  return orden;
}

function VistaPaso({
  paso,
  resuelto,
  alTerminar,
  alTocar,
  casillaTocada,
}: {
  paso: Paso;
  resuelto: boolean;
  alTerminar: (ok: boolean) => void;
  respuesta: number | null;
  alTocar: (k: string) => void;
  casillaTocada: { k: string; ok: boolean } | null;
}) {
  switch (paso.tipo) {
    case 'pregunta':
      // Antes de responder, el tablero no da pistas: sin flechas, sin marcas y sin los ejemplos
      // (que traen la explicación). Todo eso aparece cuando la respuesta es correcta.
      if (!resuelto) {
        if (paso.ilustracion) return <Ilustracion tipo={paso.ilustracion} velada />;
        const primero = paso.fen ? paso : paso.ejemplos?.[0];
        return <Tablero fen={primero?.fen ?? TABLERO_VACIO} orientacion={primero?.orientacion} formas={[]} />;
      }
    // falls through
    case 'texto':
      if (paso.ilustracion) return <Ilustracion tipo={paso.ilustracion} />;
      if (paso.ejemplos?.length)
        return <Ejemplos base={paso.fen ? { fen: paso.fen, formas: paso.formas, orientacion: paso.orientacion } : undefined} ejemplos={paso.ejemplos} />;
      return <Tablero fen={paso.fen ?? TABLERO_VACIO} orientacion={paso.orientacion} formas={flechas(paso.formas)} />;
    case 'casilla':
      return (
        <Tablero
          fen={paso.fen ?? TABLERO_VACIO}
          orientacion={paso.orientacion}
          alTocar={alTocar}
          formas={casillaTocada ? flechas([(casillaTocada.ok ? 'G' : 'R') + casillaTocada.k]) : []}
        />
      );
    case 'jugada':
      return <Secuencia fen={paso.fen} solucion={paso.solucion} orientacion={paso.orientacion} formas={paso.formas} reintentos alTerminar={alTerminar} />;
    case 'estrellas':
      return <Estrellas fen={paso.fen} estrellas={paso.estrellas} maxJugadas={paso.maxJugadas} alTerminar={alTerminar} />;
    case 'jugar':
      return <JugarObjetivo fen={paso.fen} objetivo={paso.objetivo} jugadas={paso.jugadas} nivel={paso.nivel} orientacion={paso.orientacion} alTerminar={alTerminar} />;
  }
}
