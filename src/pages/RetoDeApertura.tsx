import { useState } from 'react';
import type { Key } from '@lichess-org/chessground/types';
import Tablero from '../chess/Board';
import { leerLinea } from '../chess/lineas';
import { textoJugadas } from '../chess/util';
import Texto from '../components/Texto';
import type { RetoApertura } from '../content/aperturas/retos';
import type { CursoApertura } from '../content/tipos';
import { cambiarProgreso } from '../store/progreso';

export default function RetoDeApertura({ curso, reto }: { curso: CursoApertura; reto: RetoApertura }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const [intentadas, setIntentadas] = useState<number[]>([]);
  const [paso, setPaso] = useState(0);
  const { jugadas, error } = leerLinea(reto.posicion);
  if (error || !jugadas.length) return <p>No se pudo cargar el reto. <a href={'#/aperturas/' + curso.id}>Volver al curso</a></p>;
  const fen = jugadas[jugadas.length - 1].fenDespues;
  const resuelto = elegida === reto.correcta;
  const ejemplo = reto.ejemplo ? leerLinea(reto.ejemplo, fen).jugadas : [];
  const jugadaEjemplo = ejemplo[paso - 1];
  const ultima = jugadaEjemplo?.uci;
  const rutaPartida = '#/jugar?' + new URLSearchParams({ fen, color: curso.color, nivel: '3', reto: curso.id });

  function responder(indice: number) {
    setElegida(indice);
    if (indice === reto.correcta) {
      cambiarProgreso(p => { p.aperturasPlanes[curso.id] = true; });
    } else {
      setIntentadas([...intentadas, indice]);
    }
  }

  return (
    <article className="estudio-apertura reto-apertura">
      <div className="ruta-apertura"><a className="volver-apertura" href={'#/aperturas/' + curso.id}>← Volver al curso</a></div>
      <header className="cabecera-practica">
        <div><p className="nombre-capitulo">{curso.nombre}</p><h1>Elegí el plan</h1></div>
      </header>
      <div className="mesa-practica">
        <div className="puesto-tablero">
          <div className="marco-tablero"><Tablero fen={jugadaEjemplo?.fenDespues ?? fen} orientacion={curso.color}
            ultima={ultima ? [ultima.slice(0, 2) as Key, ultima.slice(2, 4) as Key] : undefined} /></div>
          <p className="pie-reto">{textoJugadas(jugadas.map(j => j.san))}</p>
        </div>
        <div className="panel-practica">
          <section className={`instructor${resuelto ? ' completada' : ''}`}>
            <p className="panel-contexto">Jugás con {curso.color === 'white' ? 'blancas' : 'negras'}</p>
            <h2>{reto.pregunta}</h2>
            <div className="opciones-reto" role="group" aria-label="Respuestas">
              {reto.opciones.map((opcion, i) => (
                <button key={opcion} className="accion-secundaria" type="button"
                  data-resultado={elegida === i && resuelto ? 'correcta' : intentadas.includes(i) ? 'incorrecta' : undefined}
                  disabled={resuelto || intentadas.includes(i)} onClick={() => responder(i)}>
                  <Texto texto={opcion} enUnaLinea />
                </button>
              ))}
            </div>
            <div className="resultado-reto" aria-live="polite">
              {resuelto ? <><strong>¡Ese es el plan!</strong><Texto texto={reto.explicacion} /></>
                : elegida !== null && <p>Probá otra opción. {reto.pista}</p>}
            </div>
            {resuelto && (
              <div className="acciones-fin">
                <Texto texto={reto.objetivo} />
                <a className="accion-estudio" href={rutaPartida}>Jugar contra el bot desde el reto →</a>
              </div>
            )}
          </section>
          {resuelto && ejemplo.length > 0 && (
            <section className="instructor ejemplo-reto">
              <h2>El plan en acción</h2>
              <div aria-live="polite">
                {jugadaEjemplo ? <><strong><Texto texto={'[' + jugadaEjemplo.san + ']'} enUnaLinea /></strong>{jugadaEjemplo.nota?.texto && <Texto texto={jugadaEjemplo.nota.texto} />}</>
                  : <p>Recorré una continuación de ejemplo en el tablero.</p>}
              </div>
              <div className="fila">
                <button className="accion-secundaria" disabled={!paso} onClick={() => setPaso(paso - 1)}>← Anterior</button>
                <button className="accion-secundaria" disabled={paso >= ejemplo.length} onClick={() => setPaso(paso + 1)}>Siguiente jugada →</button>
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
