// Tipos del contenido del curso. Todo el contenido (lecciones, aperturas, finales) vive en
// archivos de datos en src/content/: para agregar o corregir algo no hace falta tocar la app.
//
// Notación: las jugadas se escriben en notación algebraica INGLESA (K rey, Q dama, R torre,
// B alfil, N caballo), que es la que usan los motores y las bases de datos. La app las muestra
// con figuritas (♘f3), así que se leen igual en cualquier idioma.
//
// Flechas y círculos: 'Ge2e4' = flecha verde de e2 a e4; 'Rd5' = círculo rojo en d5.
// Colores: G verde, R rojo, B azul, Y amarillo.

export type Color = 'white' | 'black';

/**
 * Un ejemplo para mirar en el tablero: los pasos teóricos (texto y preguntas) pueden traer
 * varios, y la lección los muestra con flechas "Ejemplo 1 de 3 ‹ ›" debajo del tablero.
 */
export interface Ejemplo {
  fen: string;
  /** Qué hay que mirar en este ejemplo (una o dos oraciones). Admite **negrita** y [jugadas]. */
  texto: string;
  formas?: string[];
  orientacion?: Color;
}

/** Ilustraciones dibujadas para los pasos que no se explican con una posición. */
export type Ilustracion = 'valores' | 'reloj' | 'entrenamiento' | 'jerarquia' | 'progreso';

/** Lo que pueden mostrar los pasos teóricos además de su texto. */
export interface Apoyo {
  ejemplos?: Ejemplo[];
  ilustracion?: Ilustracion;
}

export type Paso =
  /** Explicación con un tablero opcional para mirar. */
  | ({ tipo: 'texto'; titulo?: string; texto: string; fen?: string; formas?: string[]; orientacion?: Color } & Apoyo)
  /**
   * El alumno tiene que encontrar la jugada (o la secuencia). `solucion` alterna: tu jugada,
   * respuesta del rival, tu jugada… Cada jugada puede tener alternativas separadas por '|'.
   * '#' = cualquier jugada que dé mate.
   */
  | {
      tipo: 'jugada';
      texto: string;
      fen: string;
      solucion: string[];
      pista?: string;
      explicacion?: string;
      formas?: string[];
      orientacion?: Color;
      /**
       * El texto pide una jugada concreta ("enrocá corto", "jugá 1.e4", "defendé desarrollando").
       * Puede haber otras jugadas igual de buenas que no cumplen la consigna: el validador no las avisa.
       */
      guiada?: boolean;
    }
  /** Mover UNA pieza por el tablero para comer todas las estrellas (aprender cómo se mueve). */
  | {
      tipo: 'estrellas';
      texto: string;
      fen: string; // solo la pieza del alumno (blanca) y, si hace falta, obstáculos
      estrellas: string[];
      maxJugadas?: number;
    }
  /** Jugar una posición contra Stockfish hasta cumplir el objetivo. */
  | {
      tipo: 'jugar';
      texto: string;
      fen: string;
      objetivo: 'mate' | 'coronar' | 'tablas' | 'ganar';
      /** Para 'tablas': sobrevivir este número de jugadas propias sin perder. Para 'mate': límite. */
      jugadas?: number;
      /** Nivel del rival 1–12 (por defecto 12 = máxima fuerza). */
      nivel?: number;
      pista?: string;
      orientacion?: Color;
    }
  /** Pregunta de opción múltiple. */
  | ({ tipo: 'pregunta'; texto: string; fen?: string; formas?: string[]; opciones: string[]; correcta: number; explicacion: string; orientacion?: Color } & Apoyo)
  /** Tocar la casilla correcta (p. ej. para aprender las coordenadas). */
  | { tipo: 'casilla'; texto: string; fen?: string; correctas: string[]; explicacion?: string; orientacion?: Color };

export interface Leccion {
  id: string;
  titulo: string;
  resumen: string;
  pasos: Paso[];
  /** Temas de puzzles de Lichess para practicar después (ids de temas). */
  practica?: string[];
}

export interface Modulo {
  id: string;
  titulo: string;
  descripcion: string;
  nivel: string; // p. ej. "0 → 400"
  lecciones: Leccion[];
}

// ---------------- Aperturas ----------------

export interface LineaApertura {
  id: string;
  nombre: string;
  /**
   * Jugadas desde la posición inicial, con comentarios entre llaves:
   * "1.e4 {Ocupa el centro. [%cal Ge2e4]} e5 2.Nf3 ..."
   */
  pgn: string;
  /** Marca de líneas especiales. */
  etiqueta?: 'trampa' | 'clave' | 'rara';
}

export interface CapituloApertura {
  id: string;
  nombre: string;
  intro: string;
  lineas: LineaApertura[];
}

export interface CursoApertura {
  id: string;
  nombre: string;
  color: Color; // con qué color juega el alumno
  nivel: 'inicial' | 'intermedio' | 'avanzado';
  resumen: string;
  ideas: string[]; // planes típicos, para leer antes de empezar
  capitulos: CapituloApertura[];
}

// ---------------- Finales ----------------

export interface EjercicioFinal {
  id: string;
  titulo: string;
  categoria: string;
  texto: string;
  fen: string;
  objetivo: 'mate' | 'coronar' | 'tablas' | 'ganar';
  jugadas?: number;
  pista?: string;
  dificultad: 1 | 2 | 3;
  /** Ganado en teoría aunque el motor (sin bases de finales) no lo vea claro. */
  teorico?: boolean;
}
