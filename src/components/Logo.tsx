// Logotipo "Jaque Marto" (letras en Bodoni Moda convertidas a trazos con tools/logo-jaque-marto.py).
// Monocromo (currentColor): negro en temas claros, blanco en oscuros. Nunca azul y amarillo.
import apilado from '../assets/logo/apilado.svg?raw';
import linea from '../assets/logo/linea.svg?raw';
import monograma from '../assets/logo/monograma.svg?raw';

const SVG = { apilado, linea, monograma };

export default function Logo({ forma = 'apilado', className = '' }: { forma?: keyof typeof SVG; className?: string }) {
  return <span className={`logo logo-${forma} ${className}`} dangerouslySetInnerHTML={{ __html: SVG[forma] }} />;
}
