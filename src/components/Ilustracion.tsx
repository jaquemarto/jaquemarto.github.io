// Ilustraciones dibujadas para los pasos teóricos que no se explican con una posición
// (el valor de las piezas, cómo repartir el tiempo, una rutina de entrenamiento…).
// Ocupan el lugar del tablero, con el mismo tamaño.
import type { Ilustracion as Tipo } from '../content/tipos';

const PIEZAS: { rol: string; nombre: string; valor: string; nota: string }[] = [
  { rol: 'pawn', nombre: 'Peón', valor: '1', nota: 'la unidad' },
  { rol: 'knight', nombre: 'Caballo', valor: '3', nota: 'salta' },
  { rol: 'bishop', nombre: 'Alfil', valor: '3', nota: 'diagonales' },
  { rol: 'rook', nombre: 'Torre', valor: '5', nota: 'filas y columnas' },
  { rol: 'queen', nombre: 'Dama', valor: '9', nota: 'torre + alfil' },
  { rol: 'king', nombre: 'Rey', valor: '∞', nota: 'si cae, perdés' },
];

function Valores({ velada }: { velada?: boolean }) {
  return (
    <div className="ilus ilus-valores">
      <h3>¿Cuánto vale cada pieza?</h3>
      <div className="ilus-piezas">
        {PIEZAS.map((p) => (
          <div key={p.rol} className={`ilus-pieza ${p.rol === 'king' && !velada ? 'rey' : ''}`}>
            <span className={`pieza-img ${p.rol} white`} />
            <b className="valor">{velada ? '?' : p.valor}</b>
            <span className="nombre">{p.nombre}</span>
            <span className="nota">{velada ? '\u00a0' : p.nota}</span>
          </div>
        ))}
      </div>
      {!velada && <div className="ilus-cuentas">
        <span>
          <i className={`pieza-img rook white`} /> = 5 &nbsp;&gt;&nbsp; <i className={`pieza-img knight white`} /> + <i className={`pieza-img pawn white`} /> = 4
        </span>
        <span>
          <i className={`pieza-img queen white`} /> = 9 &nbsp;≈&nbsp; <i className={`pieza-img rook white`} /> + <i className={`pieza-img rook white`} /> = 10
        </span>
      </div>}
    </div>
  );
}

/** Barras horizontales con etiqueta: sirven para el reloj y para la rutina de entrenamiento. */
function Barras({ titulo, filas, pie, velada }: { titulo: string; filas: { nombre: string; valor: number; texto: string; tono: number }[]; pie: string; velada?: boolean }) {
  const max = Math.max(...filas.map((f) => f.valor));
  return (
    <div className="ilus ilus-barras">
      <h3>{titulo}</h3>
      <div className="filas">
        {filas.map((f) => (
          <div key={f.nombre} className="fila-barra">
            <span className="nombre">{f.nombre}</span>
            <span className="pista-barra">
              {!velada && <span className={`barra tono-${f.tono}`} style={{ width: `${(f.valor / max) * 100}%` }} />}
            </span>
            <span className="texto">{velada ? '?' : f.texto}</span>
          </div>
        ))}
      </div>
      <p className="pie">{velada ? 'Respondé y te muestro cómo se reparte.' : pie}</p>
    </div>
  );
}

function Jerarquia() {
  const niveles = [
    { n: '1', t: 'Mates y amenazas de mate', d: 'tuyas y del rival' },
    { n: '2', t: 'Material', d: 'ganar o perder piezas por una táctica' },
    { n: '3', t: 'Principios', d: 'desarrollo, centro, rey seguro, estructura' },
  ];
  return (
    <div className="ilus ilus-jerarquia">
      <h3>¿Qué manda en cada jugada?</h3>
      <div className="piramide">
        {niveles.map((x, k) => (
          <div key={x.n} className={`escalon e${k}`}>
            <b>{x.n}</b>
            <span>
              <strong>{x.t}</strong>
              <small>{x.d}</small>
            </span>
          </div>
        ))}
      </div>
      <p className="pie">Lo de arriba manda sobre lo de abajo.</p>
    </div>
  );
}

function Progreso() {
  const etapas = [
    { t: 'Al principio', d: 'Reglas, mates básicos, dejar de colgar piezas' },
    { t: 'Después', d: 'Tácticas simples en tus partidas y un repertorio corto' },
    { t: 'Más adelante', d: 'Planes, finales ganados, aprender de cada derrota' },
  ];
  return (
    <div className="ilus ilus-progreso">
      <h3>Cómo se ve el progreso</h3>
      <div className="escalera">
        {etapas.map((x, k) => (
          <div key={x.t} className={`peldano p${k}`}>
            <strong>{x.t}</strong>
            <small>{x.d}</small>
          </div>
        ))}
      </div>
      <p className="pie">Mirá cómo jugás, no solo el número: el rating llega después.</p>
    </div>
  );
}

/** `velada`: la versión para una pregunta todavía sin responder, que no muestra la respuesta. */
export default function Ilustracion({ tipo, velada }: { tipo: Tipo; velada?: boolean }) {
  if (velada && (tipo === 'jerarquia' || tipo === 'progreso')) return <div className="ilus-velada"><Ilustracion tipo={tipo} /></div>;
  switch (tipo) {
    case 'valores':
      return <Valores velada={velada} />;
    case 'reloj':
      return (
        <Barras
          titulo="¿Dónde gastar el tiempo?"
          filas={[
            { nombre: 'Apertura conocida', valor: 1, texto: 'rápido', tono: 0 },
            { nombre: 'Jugadas obvias', valor: 1, texto: 'rápido', tono: 0 },
            { nombre: 'Medio juego', valor: 3, texto: 'pensá', tono: 1 },
            { nombre: 'Momentos críticos', valor: 5, texto: 'acá va el tiempo', tono: 2 },
            { nombre: 'Final (si te queda poco)', valor: 2, texto: 'simplificá', tono: 1 },
          ]}
          pie="Momento crítico: un cambio grande, un sacrificio, una amenaza del rival o el paso a un final."
          velada={velada}
        />
      );
    case 'entrenamiento':
      return (
        <Barras
          titulo="Una hora y media de entrenamiento"
          filas={[
            { nombre: 'Táctica (puzzles)', valor: 25, texto: '20–30 min', tono: 2 },
            { nombre: 'Aperturas', valor: 12, texto: '10–15 min', tono: 1 },
            { nombre: 'Finales', valor: 10, texto: '10 min', tono: 1 },
            { nombre: 'Partida lenta + análisis', valor: 40, texto: '1 partida', tono: 3 },
          ]}
          pie="Constancia > intensidad: 1 hora por día le gana a 7 horas el domingo."
          velada={velada}
        />
      );
    case 'jerarquia':
      return <Jerarquia />;
    case 'progreso':
      return <Progreso />;
  }
}
