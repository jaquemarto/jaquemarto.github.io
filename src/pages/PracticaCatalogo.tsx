import { useEffect, useState } from 'react';
import { cargarAperturas, type Apertura } from '../data/nombres';
import { idVariante, lineaCatalogo } from '../data/catalogo';
import { ir } from '../router';
import { useProgreso } from '../store/progreso';
import CursoAperturaPagina from './CursoApertura';
import PracticaApertura from './PracticaApertura';

export default function PracticaCatalogo({ id, variante }: { id: string; variante?: string }) {
  const [lista, setLista] = useState<Apertura[]>();
  const [error, setError] = useState(false);
  const p = useProgreso();
  useEffect(() => { cargarAperturas().then(setLista, () => setError(true)); }, []);
  if (error) return <p>No se pudo cargar el catálogo. <button onClick={() => location.reload()}>Reintentar</button></p>;
  if (!lista) return <p>Cargando aperturas…</p>;
  if (id === 'repaso') {
    const extras = [];
    for (const a of lista) {
      const clave = idVariante(a);
      for (const color of ['white', 'black'] as const) {
        if (p.aperturas['eco-' + color + '/' + clave]) extras.push(lineaCatalogo(a, color));
      }
    }
    return <CursoAperturaPagina id={id} extras={extras} />;
  }
  const a = lista.find(item => idVariante(item) === variante);
  if (!a) return <p>Variante desconocida. <a href="#/enciclopedia">Volver al catálogo</a></p>;
  const actual = lineaCatalogo(a, id === 'eco-white' ? 'white' : 'black');
  const salir = () => ir('enciclopedia?linea=' + encodeURIComponent(idVariante(a)));
  return <PracticaApertura actual={actual} modoInicial={p.aperturas[actual.clave]?.caja ? 'repasar' : 'aprender'}
    numero={1} cantidad={1} repasoGeneral={false} alSalir={salir} alSiguiente={salir} />;
}
