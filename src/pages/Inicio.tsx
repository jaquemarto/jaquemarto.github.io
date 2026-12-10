// "Hoy": panel con el entrenamiento del día, el calendario de días entrenados, el plan del día,
// la meta de puzzles, el rating de táctica y el progreso general.
import Logo from '../components/Logo';
import { BotonEntrar } from '../components/Cuenta';
import { useState, type FormEvent } from 'react';
import { TODAS_LAS_LECCIONES } from '../content/curso';
import { FINALES } from '../content/finales';
import { CURSOS } from '../content/aperturas';
import { diaDeHoy, hoy, rachaDias, useProgreso, type Progreso } from '../store/progreso';
import { aprendidas, lineasDe, nuevas, cantidadPendiente, todasLasLineas } from '../data/repaso';
import Icono, { type NombreIcono } from '../components/Icono';
import Adornos from '../components/Adornos';
import { ir } from '../router';

interface Tarea {
  icono: NombreIcono;
  titulo: string;
  detalle: string;
  hecho: number;
  meta: number;
  link: string;
}

export default function Inicio() {
  const p = useProgreso();
  const d = diaDeHoy(p);
  const racha = rachaDias(p);
  const min = p.ajustes.minutosDiarios;
  const meta = { puzzles: min <= 30 ? 10 : min <= 60 ? 20 : 30, nuevas: min <= 30 ? 2 : min <= 60 ? 3 : 5, lecciones: min <= 30 ? 1 : 2 };

  const pend = cantidadPendiente(p);
  const proxLeccion = TODAS_LAS_LECCIONES.find((x) => !p.lecciones[x.leccion.id]);
  const cursoNuevo = CURSOS.find((c) => nuevas(p, lineasDe(c)).length);
  const proxFinal = FINALES.find((f) => !p.finales[f.id]?.fecha && !f.teorico);
  const lecHechas = TODAS_LAS_LECCIONES.filter((x) => p.lecciones[x.leccion.id]).length;
  const todas = todasLasLineas();
  const lineasAprendidas = aprendidas(p, todas);
  const finalesHechos = FINALES.filter((f) => p.finales[f.id]?.fecha).length;

  const tareas: Tarea[] = [
    {
      icono: 'repaso',
      titulo: pend ? `Repasar ${pend} líneas de apertura` : 'Repasos de apertura al día',
      detalle: 'Primero lo que ya aprendiste, para que no se borre.',
      // Sin repasos pendientes, esta tarea ya está hecha.
      hecho: pend ? d.repasos : Math.max(1, d.repasos),
      meta: pend ? d.repasos + pend : Math.max(1, d.repasos),
      link: '#/aperturas/repaso',
    },
    {
      icono: 'curso',
      titulo: proxLeccion ? `Lección: ${proxLeccion.leccion.titulo}` : 'Curso completo',
      detalle: proxLeccion?.modulo.titulo ?? 'Repasá cualquier lección cuando quieras.',
      hecho: proxLeccion ? d.lecciones : meta.lecciones,
      meta: meta.lecciones,
      link: proxLeccion ? `#/curso/${proxLeccion.leccion.id}` : '#/curso',
    },
    {
      icono: 'tactica',
      titulo: `${meta.puzzles} puzzles de táctica`,
      detalle: `${d.puzzlesBien} bien hasta ahora · lo que más rápido sube tu nivel`,
      hecho: d.puzzles,
      meta: meta.puzzles,
      link: '#/tactica',
    },
    {
      icono: 'aperturas',
      titulo: cursoNuevo ? `Aprender ${meta.nuevas} líneas nuevas` : 'Repertorio completo',
      detalle: cursoNuevo ? cursoNuevo.nombre : 'Ya aprendiste todas las líneas.',
      hecho: cursoNuevo ? d.nuevas : meta.nuevas,
      meta: meta.nuevas,
      link: cursoNuevo ? `#/aperturas/${cursoNuevo.id}` : '#/aperturas',
    },
    {
      icono: 'finales',
      titulo: proxFinal ? `Final: ${proxFinal.titulo}` : 'Finales completos',
      detalle: 'Un final por día contra el motor.',
      hecho: proxFinal ? d.finales : 1,
      meta: 1,
      link: proxFinal ? `#/finales/${proxFinal.id}` : '#/finales',
    },
    {
      icono: 'jugar',
      titulo: 'Una partida lenta y su análisis',
      detalle: 'Con tiempo (15+10 o más) y después revisá tus errores.',
      hecho: d.partidas,
      meta: 1,
      link: '#/jugar',
    },
  ];
  const hechas = tareas.filter((t) => t.hecho >= t.meta).length;

  const fecha = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  const nombre = p.ajustes.nombre?.trim();

  function buscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q')?.toString().trim();
    ir(q ? `enciclopedia?q=${encodeURIComponent(q)}` : 'enciclopedia');
  }

  return (
    <div>
      <header className="hoy-cabecera">
        <div>
          <Logo forma="linea" className="logo-inicio" />
          <h1>{nombre ? `Hola, ${nombre}!` : '¡Hola!'}</h1>
          <p>
            Mirá cómo viene tu entrenamiento · <span style={{ textTransform: 'capitalize' }}>{fecha}</span>
          </p>
        </div>
        <div className="hoy-acciones">
          <form className="buscador-pildora" onSubmit={buscar} role="search">
            <Icono nombre="buscar" tam={17} />
            <input name="q" type="search" placeholder="Buscar una apertura…" aria-label="Buscar una apertura" />
          </form>
          <BotonEntrar />
          <a className="boton primario" href="#/jugar">
            Jugar
          </a>
        </div>
      </header>

      <div className="panel-hoy">
        <Heroe p={p} meta={meta} tareas={tareas} />
        <Calendario p={p} racha={racha} />

        <div className="lateral">
          <MedidorPuzzles hechos={d.puzzles} meta={meta.puzzles} rating={p.puzzles.rating} />
          <MetaRating rating={p.puzzles.rating} />
        </div>

        <section className="tarjeta plan">
          <div className="tarjeta-titulo">
            <div>
              <h2>Plan del día</h2>
              <p>Plan de {min} minutos, en este orden.</p>
            </div>
            <span className="etiqueta">
              {hechas}/{tareas.length} hechas
            </span>
          </div>
          <div className="lista-plan">
            {tareas.map((t) => (
              <FilaPlan key={t.titulo} t={t} />
            ))}
          </div>
          {hechas === tareas.length && <div className="aviso-caja bien chico">¡Plan completo! Si querés más, jugá otra partida o probá la contrarreloj de puzzles.</div>}
        </section>



        <div className="derecha">
          <section className="tarjeta camino">
            <div className="tarjeta-titulo">
              <div>
                <h2>Tu camino</h2>
                <p>Todo lo que llevás aprendido.</p>
              </div>
            </div>
            <div className="mini-stats">
              <MiniStat valor={lecHechas} total={TODAS_LAS_LECCIONES.length} texto="Lecciones" icono="curso" tono="#34c77b" />
              <MiniStat valor={lineasAprendidas} total={todas.length} texto="Líneas de apertura" icono="aperturas" tono="#3b9cff" />
              <MiniStat valor={finalesHechos} total={FINALES.length} texto="Finales" icono="finales" tono="#ff7a2f" />
              <MiniStat valor={p.puzzles.resueltos} texto="Puzzles resueltos" icono="tactica" tono="#a66bff" />
            </div>
          </section>
          <section className="tarjeta partidas">
            <div className="tarjeta-titulo">
              <div>
                <h2>Últimas partidas</h2>
                <p>Analizarlas es la mitad del aprendizaje.</p>
              </div>
              <a className="boton chico" href="#/jugar">
                <Icono nombre="mas" tam={15} /> Nueva
              </a>
            </div>
            {p.partidas.length === 0 ? (
              <p className="suave chico">Todavía no jugaste ninguna. Cuando termines una, aparece acá para analizarla.</p>
            ) : (
              <div className="lista-plan">
                {p.partidas.slice(0, 4).map((g, i) => (
                  <a key={i} className="fila-plan" href={`#/analisis?partida=${i}`} style={{ gridTemplateColumns: '38px minmax(0,1fr) 30px' }}>
                    <span className="avatar">
                      <Icono nombre={g.resultado === 'gane' ? 'trofeo' : g.resultado === 'tablas' ? 'tablas' : g.modo === 'dos' ? 'dos' : 'jugar'} tam={18} />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <div className="titulo">{tituloPartida(g)}</div>
                      <div className="detalle">
                        {g.nombres ? `${g.nombres.white} vs ${g.nombres.black}` : `Nivel ${g.nivel} · ${g.color === 'white' ? 'blancas' : 'negras'}`} · {Math.ceil(g.pgn.split(' ').filter(Boolean).length / 2)} jugadas ·{' '}
                        {new Date(g.fecha).toLocaleDateString('es-AR')}
                      </div>
                    </span>
                    <span className="ir">
                      <Icono nombre="analisis" tam={17} />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function tituloPartida(g: Progreso['partidas'][number]) {
  if (g.nombres) return g.resultado === 'tablas' ? 'Tablas' : `Ganó ${g.resultado === 'gane' ? g.nombres.white : g.nombres.black}`;
  return { gane: 'Ganaste', perdi: 'Perdiste', tablas: 'Tablas', abandonada: 'Sin terminar' }[g.resultado];
}

/** Tarjeta de color: qué hacer ahora (un solo botón grande) y cuánto llevás hecho hoy. */
function Heroe({ p, meta, tareas }: { p: Progreso; meta: { puzzles: number; nuevas: number; lecciones: number }; tareas: Tarea[] }) {
  const d = diaDeHoy(p);
  const siguiente = tareas.find((t) => t.hecho < t.meta);
  const hechas = tareas.filter((t) => t.hecho >= t.meta).length;
  const medidores = [
    { texto: 'Puzzles', valor: d.puzzles, meta: meta.puzzles },
    { texto: 'Líneas de apertura', valor: d.repasos + d.nuevas, meta: meta.nuevas },
    { texto: 'Lecciones y finales', valor: d.lecciones + d.finales, meta: meta.lecciones + 1 },
  ];
  return (
    <section className="tarjeta heroe">
      <div className="tarjeta-titulo" style={{ position: 'relative', zIndex: 1 }}>
        <h2>Tu entrenamiento de hoy</h2>
      </div>
      <Adornos estilo={p.ajustes.estilo} />
      {siguiente ? (
        <a className="proximo-paso" href={siguiente.link}>
          <span className="proximo-icono">
            <Icono nombre={siguiente.icono} tam={22} />
          </span>
          <span className="proximo-texto">
            <small>
              {hechas ? 'Lo próximo' : 'Empezá por acá'} · paso {tareas.indexOf(siguiente) + 1} de {tareas.length}
            </small>
            <b>{siguiente.titulo}</b>
          </span>
          <span className="proximo-ir" aria-hidden="true">
            <Icono nombre="flecha" tam={18} />
          </span>
        </a>
      ) : (
        <div className="proximo-paso listo">
          <span className="proximo-icono">
            <Icono nombre="trofeo" tam={22} />
          </span>
          <span className="proximo-texto">
            <small>Plan completo</small>
            <b>¡Listo por hoy! Si querés más, jugá una partida.</b>
          </span>
        </div>
      )}
      <div className="medidores-hoy">
        {medidores.map((m) => (
          <div key={m.texto} className="medidor-hoy">
            <div className="medidor-hoy-texto">
              <span>{m.texto}</span>
              <b>
                {m.valor}
                <span> / {m.meta}</span>
              </b>
            </div>
            <div className="medidor-hoy-barra">
              <i style={{ width: `${Math.min(100, (m.valor / Math.max(1, m.meta)) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const DIAS_SEM = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

/** Tarjeta oscura: calendario del mes con los días en que entrenaste. */
function Calendario({ p, racha }: { p: Progreso; racha: number }) {
  const [desfase, setDesfase] = useState(0);
  const base = new Date();
  const mes = new Date(base.getFullYear(), base.getMonth() + desfase, 1);
  const diasMes = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
  const vacios = (mes.getDay() + 6) % 7; // semana empieza en lunes
  const clave = (n: number) => `${mes.getFullYear()}-${String(mes.getMonth() + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
  const hoyK = hoy();
  const entreno = (k: string) => {
    const v = p.diario[k];
    return !!v && Object.values(v).some((x) => x > 0);
  };
  const diasEntrenados = Array.from({ length: diasMes }, (_, i) => clave(i + 1)).filter(entreno).length;
  const nombreMes = mes.toLocaleDateString('es-AR', { month: 'long', year: desfase ? 'numeric' : undefined });

  return (
    <section className="tarjeta calendario">
      <div className="tarjeta-titulo">
        <div>
          <h2>Tus días de entrenamiento</h2>
          <p>
            {diasEntrenados} {diasEntrenados === 1 ? 'día' : 'días'} este mes · racha de {racha}
          </p>
        </div>
        <div className="mes">
          <button onClick={() => setDesfase(desfase - 1)} aria-label="Mes anterior">
            <Icono nombre="izquierda" tam={16} />
          </button>
          <span style={{ textTransform: 'capitalize', minWidth: 64, textAlign: 'center' }}>{nombreMes}</span>
          <button onClick={() => setDesfase(Math.min(0, desfase + 1))} aria-label="Mes siguiente" disabled={desfase === 0} style={{ opacity: desfase === 0 ? 0.3 : 1 }}>
            <Icono nombre="derecha" tam={16} />
          </button>
        </div>
      </div>
      <div className="dias">
        {DIAS_SEM.map((x, i) => (
          <span key={i} className="dsem">
            {x}
          </span>
        ))}
        {Array.from({ length: vacios }, (_, i) => (
          <span key={'v' + i} />
        ))}
        {Array.from({ length: diasMes }, (_, i) => {
          const k = clave(i + 1);
          const clases = ['dia', entreno(k) ? 'entreno' : '', k === hoyK ? 'hoy' : '', k > hoyK ? 'futuro' : ''].join(' ');
          return (
            <span key={k} className={clases}>
              {i + 1}
            </span>
          );
        })}
      </div>
      <div className="leyenda-cal">
        <span>
          <i style={{ boxShadow: 'inset 0 0 0 1.5px currentColor' }} /> Hoy
        </span>
        <span>
          <i style={{ background: 'var(--resalte)' }} /> Entrenaste
        </span>
        <span>
          <Icono nombre="racha" tam={13} /> {racha} {racha === 1 ? 'día seguido' : 'días seguidos'}
        </span>
      </div>
    </section>
  );
}

/** Medidor semicircular con marcas: puzzles hechos hoy contra la meta. */
function MedidorPuzzles({ hechos, meta, rating }: { hechos: number; meta: number; rating: number }) {
  const marcas = 34;
  const llenas = Math.round(Math.min(1, hechos / meta) * marcas);
  const r = 44;
  const c = 56;
  const inicio = 135; // grados: arco de 270°
  return (
    <section className="tarjeta">
      <div className="medidor">
        <div>
          <h2 style={{ fontSize: '1.02rem', margin: 0 }}>Puzzles de hoy</h2>
          <p className="suave chico" style={{ margin: '2px 0 18px' }}>
            Mantené el ojo táctico
          </p>
          <a className="enlace-accion" href="#/tactica">
            Resolver <span className="redondito"><Icono nombre="flecha" tam={14} grosor={2.2} /></span>
          </a>
        </div>
        <div style={{ position: 'relative' }}>
          <svg width={c * 2} height={c * 2} viewBox={`0 0 ${c * 2} ${c * 2}`} aria-hidden="true">
            {Array.from({ length: marcas }, (_, i) => {
              const a = ((inicio + (270 * i) / (marcas - 1)) * Math.PI) / 180;
              const x1 = c + Math.cos(a) * (r - 6);
              const y1 = c + Math.sin(a) * (r - 6);
              const x2 = c + Math.cos(a) * (r + 4);
              const y2 = c + Math.sin(a) * (r + 4);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={2.4} strokeLinecap="round" stroke={i < llenas ? 'var(--resalte-2)' : 'color-mix(in srgb, var(--suave) 28%, transparent)'} />;
            })}
            <text x={c} y={c - 4} textAnchor="middle" fontSize="10" fill="var(--suave)">
              de {meta}
            </text>
            <text x={c} y={c + 16} textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--texto)" className="centro">
              {hechos}
            </text>
          </svg>
          <span className="chip-dato" style={{ position: 'absolute', right: -6, top: 2 }} title="Tu rating de táctica">
            {Math.round(rating)}
          </span>
        </div>
      </div>
    </section>
  );
}

/** Barra con marcas: el rating de táctica camino al próximo escalón de 200 puntos. */
function MetaRating({ rating }: { rating: number }) {
  const desde = Math.floor(rating / 200) * 200;
  const hasta = desde + 200;
  const pct = Math.round(((rating - desde) / (hasta - desde)) * 100);
  return (
    <section className="tarjeta">
      <div className="tarjeta-titulo" style={{ marginBottom: 0 }}>
        <div>
          <h2 style={{ fontSize: '1.02rem' }}>Próximo escalón</h2>
          <p>Rating de táctica</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <b style={{ fontSize: '1.25rem', fontFamily: 'var(--fuente-titulos)' }}>{pct}%</b>
          <div className="suave" style={{ fontSize: '0.75rem' }}>
            hecho
          </div>
        </div>
      </div>
      <div className="meta-barra">
        <div className="pista-barra" />
        <div className="lleno" style={{ width: `max(14px, ${pct}%)` }} />
        <span className="globo" style={{ left: `clamp(24px, ${pct}%, calc(100% - 24px))` }}>
          {Math.round(rating)}
        </span>
      </div>
      <div className="extremos">
        <span>{desde}</span>
        <span>{hasta}</span>
      </div>
    </section>
  );
}

function FilaPlan({ t }: { t: Tarea }) {
  const hecha = t.hecho >= t.meta;
  const segs = Math.min(t.meta, 12);
  const llenos = Math.round(Math.min(1, t.hecho / t.meta) * segs);
  return (
    <a className={`fila-plan ${hecha ? 'hecha' : ''}`} href={t.link}>
      <span className="avatar">
        <Icono nombre={hecha ? 'check' : t.icono} tam={18} />
      </span>
      <span style={{ minWidth: 0 }}>
        <div className="titulo">{t.titulo}</div>
        <div className="detalle">{t.detalle}</div>
      </span>
      <span className="avance">
        <span>
          <b>
            {Math.min(t.hecho, t.meta)}/{t.meta}
          </b>
        </span>
        <span className="segmentos" aria-hidden="true">
          {Array.from({ length: segs }, (_, i) => (
            <i key={i} className={i < llenos ? 'lleno' : ''} />
          ))}
        </span>
      </span>
      <span className="ir">
        <Icono nombre="flecha" tam={16} />
      </span>
    </a>
  );
}

function MiniStat({ valor, total, texto, icono, tono }: { valor: number; total?: number; texto: string; icono: NombreIcono; tono: string }) {
  const pct = total ? Math.min(100, (valor / Math.max(1, total)) * 100) : 0;
  return (
    <div className="widget" style={{ ['--tono' as string]: tono }}>
      <div className="widget-cabeza">
        <Icono nombre={icono} tam={16} grosor={2} />
        <span>{texto}</span>
      </div>
      <div className="widget-valor">
        {valor}
        {total !== undefined && <small>/{total}</small>}
      </div>
      {total !== undefined ? (
        <div className="barra-marcas" aria-hidden="true">
          <div style={{ width: `${pct}%` }} />
        </div>
      ) : (
        <div className="widget-pie">en total</div>
      )}
    </div>
  );
}
