// Logotipo "Jaque Marto": diseño hecho con Google Flow y pasado a trazos con tools/vectorizar-logo.py.
// Monocromo (currentColor): negro en temas claros, blanco en oscuros. Nunca azul y amarillo.
import apilado from '../assets/logo/apilado.svg?raw';
import linea from '../assets/logo/linea.svg?raw';
import marca from '../assets/logo/marca.svg?raw';

const SVG = { apilado, linea, marca };

export default function Logo({ forma = 'apilado', className = '' }: { forma?: keyof typeof SVG; className?: string }) {
  return <span className={`logo logo-${forma} ${className}`} dangerouslySetInnerHTML={{ __html: SVG[forma] }} />;
}
