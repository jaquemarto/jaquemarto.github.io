import Logo from './components/Logo';
import { AvatarMenu } from './components/Cuenta';
import { useEffect, useMemo } from 'react';
import { cssSkins } from './chess/skins';
import Icono, { type NombreIcono } from './components/Icono';
import Musica from './components/Musica';
import { useRuta } from './router';
import { useProgreso } from './store/progreso';
import Inicio from './pages/Inicio';
import Curso from './pages/Curso';
import LeccionPagina from './pages/Leccion';
import Aperturas from './pages/Aperturas';
import CursoAperturaPagina from './pages/CursoApertura';
import Tactica from './pages/Tactica';
import Finales from './pages/Finales';
import Jugar from './pages/Jugar';
import Analisis from './pages/Analisis';
import PracticaCatalogo from './pages/PracticaCatalogo';
import Enciclopedia from './pages/Enciclopedia';
import Ajustes from './pages/Ajustes';
import DosJugadores from './pages/DosJugadores';
import Glosario from './pages/Glosario';

// Menú lateral: grupos de íconos (con nombre visible al pasar el mouse).
const MENU: { ruta: string; ico: NombreIcono; nombre: string }[][] = [
  [
    { ruta: 'inicio', ico: 'hoy', nombre: 'Hoy' },
    { ruta: 'curso', ico: 'curso', nombre: 'Curso' },
    { ruta: 'aperturas', ico: 'aperturas', nombre: 'Aperturas' },
    { ruta: 'tactica', ico: 'tactica', nombre: 'Táctica' },
    { ruta: 'finales', ico: 'finales', nombre: 'Finales' },
  ],
  [
    { ruta: 'jugar', ico: 'jugar', nombre: 'Jugar' },
    { ruta: 'dos', ico: 'dos', nombre: 'Dos jugadores' },
    { ruta: 'analisis', ico: 'analisis', nombre: 'Análisis' },
    { ruta: 'enciclopedia', ico: 'enciclopedia', nombre: 'Enciclopedia' },
    { ruta: 'glosario', ico: 'glosario', nombre: 'Glosario' },
  ],
];

export default function App() {
  const ruta = useRuta();
  const p = useProgreso();
  const seccion = ruta[0] ?? 'inicio';

  useEffect(() => {
    const raiz = document.documentElement;
    if (p.ajustes.tema === 'auto') raiz.removeAttribute('data-tema');
    else raiz.setAttribute('data-tema', p.ajustes.tema);
    raiz.setAttribute('data-estilo', p.ajustes.estilo);
  }, [p.ajustes.tema, p.ajustes.estilo]);

  // El tablero y las piezas elegidas se aplican a todos los tableros con una hoja de estilos.
  const skins = useMemo(() => cssSkins(p.ajustes.tablero, p.ajustes.piezas), [p.ajustes.tablero, p.ajustes.piezas]);

  let pagina;
  switch (seccion) {
    case 'curso':
      pagina = ruta[1] ? <LeccionPagina key={ruta[1]} id={ruta[1]} /> : <Curso />;
      break;
    case 'aperturas':
      pagina = ['eco-white', 'eco-black', 'repaso'].includes(ruta[1]) ? <PracticaCatalogo key={location.hash} id={ruta[1]} variante={ruta[2]} /> : ruta[1] ? <CursoAperturaPagina key={location.hash} id={ruta[1]} lineaId={ruta[2]} /> : <Aperturas />;
      break;
    case 'tactica':
      pagina = <Tactica />;
      break;
    case 'finales':
      pagina = <Finales key={ruta[1] ?? ''} id={ruta[1]} />;
      break;
    case 'jugar':
      pagina = <Jugar key={location.hash} />;
      break;
    case 'dos':
      pagina = <DosJugadores />;
      break;
    case 'analisis':
      pagina = <Analisis key={location.hash} />;
      break;
    case 'enciclopedia':
      pagina = <Enciclopedia />;
      break;
    case 'glosario':
      pagina = <Glosario />;
      break;
    case 'ajustes':
      pagina = <Ajustes />;
      break;
    default:
      pagina = <Inicio />;
  }

  return (
    <div className={`app estilo-${p.ajustes.estilo}${seccion === 'aperturas' && ruta[1] ? ' sala-aperturas' : ''}`}>
      <style>{skins}</style>
      <nav className="menu" aria-label="Secciones">
        <a href="#/inicio" className="marca" aria-label="Jaque Marto: inicio">
          <Logo forma="marca" />
        </a>
        {MENU.map((grupo, g) => (
          <div key={g} className="grupo">
            {grupo.map((m) => (
              <a
                key={m.ruta}
                href={`#/${m.ruta}`}
                aria-label={m.nombre}
                data-nombre={m.nombre}
                className={seccion === m.ruta || (m.ruta === 'inicio' && !ruta[0]) ? 'activo' : ''}
              >
                <Icono nombre={m.ico} />
                <span className="nombre-menu">{m.nombre}</span>
              </a>
            ))}
          </div>
        ))}
        <div className="grupo grupo-pie">
          <AvatarMenu />
          <Musica />
          <a href="#/ajustes" aria-label="Ajustes" data-nombre="Ajustes" className={seccion === 'ajustes' ? 'activo' : ''}>
            <Icono nombre="ajustes" />
            <span className="nombre-menu">Ajustes</span>
          </a>
        </div>
      </nav>
      <main className="contenido">{pagina}</main>
    </div>
  );
}
