// Reproductor de una lección: pasos de texto, ejercicios, preguntas y partidas contra el motor.
import { useEffect, useRef, useState } from 'react';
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
  // Opciones equivocadas que ya se probaron en esta pregunta (quedan marcadas y no se pueden volver a tocar).
  const [probadas, setProbadas] = useState<number[]>([]);
  // Pasos donde hubo algún error, para el resumen final.
  const [fallos, setFallos] = useState<Record<number, boolean>>({});
  // Hacia dónde se movió el último cambio de paso: la tarjeta entra desde ese lado.
  const [dir, setDir] = useState<1 | -1>(1);

  // Teclado: 1–4 eligen una opción, Enter pasa al siguiente paso. Se lee siempre la última versión.
  const teclas = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    const f = (e: KeyboardEvent) => teclas.current(e);
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);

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

  const ordenOpciones = paso.tipo === 'pregunta' ? mezclar(paso.opciones.length, semilla + i * 7919) : [];

  function elegir(k: number) {
    if (paso.tipo !== 'pregunta' || hecho[i] || probadas.includes(k)) return;
    setRespuesta(k);
    const ok = k === paso.correcta;
    sonar(ok ? 'bien' : 'mal');
    if (ok) marcar(true);
    else {
      setProbadas((x) => [...x, k]);
      setFallos((f) => ({ ...f, [i]: true }));
    }
  }

  teclas.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const objetivo = e.target instanceof Element ? e.target : null;
    if (objetivo?.closest('input, textarea, select, [contenteditable]')) return;
    if (paso.tipo === 'pregunta' && /^[1-9]$/.test(e.key)) {
      const k = ordenOpciones[+e.key - 1];
      if (k !== undefined) elegir(k);
      return;
    }
    if (e.key === 'Enter' && completo && !terminada && !objetivo?.closest('button:not(.opcion), a, summary')) {
      e.preventDefault();
      avanzar();
    }
  };

  function avanzar() {
    if (i + 1 < leccion.pasos.length) {
      irAPaso(i + 1);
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
    setDir(k < i ? -1 : 1);
    setI(k);
    setIntento(0);
    setRespuesta(null);
    setProbadas([]);
    setCasillaTocada(null);
  }

  function volver() {
    if (i > 0) irAPaso(i - 1);
  }

  if (terminada) {
    const conPregunta = leccion.pasos.filter((x) => x.tipo !== 'texto').length;
    const limpias = conPregunta - Object.keys(fallos).length;
    return (
      <div className="leccion-fin">
        <div className="tarjeta">
          <div className="trofeo-fin">
            <Icono nombre="trofeo" tam={38} />
          </div>
          <h1>¡Lección completada!</h1>
          <p className="suave">{leccion.titulo}</p>
          {conPregunta > 0 && (
            <p className="resumen-fin">
              {limpias === conPregunta
                ? `Resolviste los ${conPregunta} ejercicios sin errores.`
                : `Resolviste ${limpias} de ${conPregunta} ejercicios al primer intento.`}
            </p>
          )}
          {leccion.practica?.length ? (
            <div className="practica-fin">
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
              <button className="boton primario" autoFocus onClick={() => ir(`curso/${siguiente.id}`)}>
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

  const acerto = paso.tipo === 'pregunta' && respuesta === paso.correcta;

  return (
    <div className="leccion">
      <div className="cabecera-zona" style={{ marginBottom: 12, alignItems: 'flex-end' }}>
        <div>
          <a href="#/curso" className="volver-panel" style={{ margin: 0 }}>
            ← {modulo.titulo}
          </a>
          <h1 style={{ marginTop: 6 }}>{leccion.titulo}</h1>
        </div>
        {yaCompletada && <span className="etiqueta bien">✓ Completada</span>}
      </div>
      <div className="progreso-leccion">
        <div className="pasos-indicador" role="progressbar" aria-valuemin={1} aria-valuemax={leccion.pasos.length} aria-valuenow={i + 1} aria-label="Progreso de la lección">
          {leccion.pasos.map((_, k) =>
            yaCompletada ? (
              <button key={k} type="button" className={k === i ? 'actual' : 'hecho'} onClick={() => irAPaso(k)} aria-label={`Ir al paso ${k + 1}`} />
            ) : (
              <span key={k} className={k < i ? 'hecho' : k === i ? (completo ? 'actual listo' : 'actual') : ''} />
            ),
          )}
        </div>
        <span className="contador-pasos">
          <b>{i + 1}</b> de {leccion.pasos.length}
        </span>
      </div>
      <div className="zona">
        <div className="zona-tablero aparece-tablero" key={`t${i}`}>
          <VistaPaso key={`${id}-${i}-${intento}`} paso={paso} resuelto={!!hecho[i]} alTerminar={marcar} respuesta={respuesta} alTocar={(k) => {
            if (paso.tipo !== 'casilla' || hecho[i]) return;
            const ok = paso.correctas.includes(k);
            setCasillaTocada({ k, ok });
            sonar(ok ? 'bien' : 'mal');
            if (ok) marcar(true);
            else setFallos((f) => ({ ...f, [i]: true }));
          }} casillaTocada={casillaTocada} />
        </div>
        <div className="panel">
          <div className={`tarjeta texto-leccion aparece-panel ${dir < 0 ? 'desde-izquierda' : ''}`} key={`p${i}`}>
            {paso.tipo === 'texto' && paso.titulo && <h2>{paso.titulo}</h2>}
            <Texto texto={paso.texto} />
            {paso.tipo === 'jugada' && hecho[i] && paso.explicacion && (
              <Aviso ok>
                <Texto texto={paso.explicacion} />
              </Aviso>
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
              <Aviso ok={casillaTocada.ok} key={casillaTocada.k}>
                {casillaTocada.ok ? `¡Sí! ${paso.explicacion ?? ''}` : `Esa es ${casillaTocada.k}. Probá otra vez.`}
              </Aviso>
            )}
            {paso.tipo === 'pregunta' && (
              <div className={`opciones ${hecho[i] ? 'resueltas' : ''}`} role="group" aria-label="Opciones">
                {ordenOpciones.map((k, j) => {
                  const correcta = !!hecho[i] && k === paso.correcta;
                  const mal = probadas.includes(k);
                  return (
                    <button
                      key={k}
                      className={`boton opcion ${correcta ? 'correcta' : ''} ${mal ? 'incorrecta' : ''}`}
                      disabled={mal || !!hecho[i]}
                      aria-pressed={correcta || mal}
                      onClick={() => elegir(k)}
                    >
                      <span className="letra-opcion" aria-hidden>
                        {correcta ? <Icono nombre="check" tam={15} grosor={2.6} /> : mal ? <Icono nombre="cerrar" tam={14} grosor={2.6} /> : j + 1}
                      </span>
                      <span className="texto-opcion">{o(paso.opciones[k])}</span>
                    </button>
                  );
                })}
                {respuesta !== null && (
                  <Aviso ok={acerto} key={`r${respuesta}`}>
                    {acerto ? <Texto texto={paso.explicacion} /> : 'No es esa. Pensalo de nuevo.'}
                  </Aviso>
                )}
              </div>
            )}
          </div>
          <div className="fila acciones-leccion">
            <button className="boton" onClick={volver} disabled={i === 0}>
              ← Anterior
            </button>
            <button className={`boton primario ${completo && paso.tipo !== 'texto' && !yaCompletada ? 'listo' : ''}`} onClick={avanzar} disabled={!completo} title="Enter">
              {i + 1 < leccion.pasos.length ? 'Siguiente →' : 'Terminar lección ✓'}
            </button>
            {paso.tipo !== 'texto' && paso.tipo !== 'pregunta' && paso.tipo !== 'casilla' && (
              <button className="boton" onClick={() => { setIntento((n) => n + 1); setHecho((h) => ({ ...h, [i]: false })); }}>
                <Icono nombre="repaso" tam={15} /> Repetir
              </button>
            )}
            {!completo && (
              <button className="boton chico" style={{ marginLeft: 'auto' }} onClick={() => { setFallos((f) => ({ ...f, [i]: true })); marcar(true); }} title="Pasar sin resolver">
                Saltar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Caja de resultado: verde con ✓ o roja con ✗, y la avisa al lector de pantalla. */
function Aviso({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <div className={`aviso-caja aviso-resultado ${ok ? 'bien' : 'mal'}`} role="status" aria-live="polite">
      <span className="icono-resultado" aria-hidden>
        <Icono nombre={ok ? 'check' : 'cerrar'} tam={14} grosor={2.6} />
      </span>
      <div className="cuerpo-resultado">{children}</div>
    </div>
  );
}

/** El texto de una opción: las jugadas entre corchetes se muestran como fichas. */
function o(texto: string) {
  return <Texto texto={texto} enUnaLinea />;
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
