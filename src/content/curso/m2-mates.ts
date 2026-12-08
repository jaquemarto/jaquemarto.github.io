// Módulo 2 — Mates: patrones de mate en 1 y los mates básicos con pocas piezas.
import type { Modulo } from '../tipos';

export const mates: Modulo = {
  id: 'm2',
  titulo: '2. Dar jaque mate',
  descripcion: 'Los patrones de mate que más se repiten y la técnica para dar mate con dama, torre, dos torres y dos alfiles.',
  nivel: '300 → 600',
  lecciones: [
    {
      id: 'patrones-mate',
      titulo: 'Patrones de mate en 1',
      resumen: 'Ocho dibujos de mate que vas a ver toda la vida.',
      practica: ['mateIn1', 'backRankMate'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Los maestros no "calculan" la mayoría de los mates: los **reconocen**. Hay dibujos que se repiten una y otra vez. En esta lección vas a ver los más comunes. Para cada uno, preguntate: ¿qué casillas tiene el rey para escapar y quién las tapa?',
        },
        { tipo: 'jugada', texto: '**Mate del pasillo.** El rey está encerrado por sus propios peones.', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', solucion: ['Rd8#'], explicacion: 'El error más común entre principiantes es no dejarle una salida al rey (una "ventanita" con h3 o g3).' },
        { tipo: 'jugada', texto: '**El beso de la muerte.** La dama se pega al rey, protegida por tu rey.', fen: '1k6/7Q/2K5/8/8/8/8/8 w - - 0 1', solucion: ['Qb7#'], explicacion: 'La dama en b7 controla todas las casillas de escape y el rey negro no la puede comer porque la protege tu rey.' },
        { tipo: 'jugada', texto: '**La escalera.** Una torre corta la fila 7; la otra da mate en la 8.', fen: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', solucion: ['Rb8#'], explicacion: 'Dos torres (o dama y torre) en filas vecinas: el dibujo de mate más fácil de forzar.' },
        { tipo: 'jugada', texto: '**Mate de la coz** (o mate ahogado). El rey está rodeado por sus propias piezas.', fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1', solucion: ['Nf7#'], explicacion: 'El caballo es la única pieza que da jaque por encima de las demás. Si el rey no tiene aire, a veces un caballo alcanza.' },
        { tipo: 'jugada', texto: '**Mate de Anastasia.** El caballo de e7 tapa g8 y g6; la torre da el golpe.', fen: '7k/4N1p1/8/8/8/3R4/8/6K1 w - - 0 1', solucion: ['Rh3#'], explicacion: 'Caballo en e7 + torre en la columna h: un mate muy común contra el enroque corto.' },
        { tipo: 'jugada', texto: '**Dama y alfil contra h7.** La dama come en h7 apoyada por el alfil.', fen: 'r4rk1/5ppp/8/8/8/3B4/8/6KQ w - - 0 1', solucion: ['Qxh7#'], explicacion: 'El alfil de d3 apunta a h7: con la dama en la misma casilla, es mate. Este ataque aparece en muchísimas aperturas.' },
        { tipo: 'jugada', texto: '**Mate de Boden.** Dos alfiles cruzados contra el enroque largo.', fen: '2kr4/p2n4/2p5/8/5B2/8/4B3/6K1 w - - 0 1', solucion: ['Ba6#'], explicacion: 'El alfil de f4 tapa b8 y c7; el otro da jaque desde a6. Las piezas propias del rey le cierran el resto.' },
        { tipo: 'jugada', texto: '**Mate árabe.** Torre y caballo contra el rey en la esquina.', fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', solucion: ['Rh7#'], explicacion: 'El caballo protege la torre y además tapa g8. Uno de los mates más antiguos que se conocen.' },
      ],
    },
    {
      id: 'mate-dama',
      titulo: 'Mate con rey y dama',
      resumen: 'La técnica de la caja: un mate que tenés que poder dar dormido.',
      pasos: [
        {
          tipo: 'texto',
          titulo: 'La técnica de la caja',
          texto:
            'Con rey y dama contra rey solo, **siempre se gana**. La técnica:\n\n- Poné la dama **a un salto de caballo** del rey rival: así lo encerrás en una "caja".\n- Cada vez que el rey se mueve, **achicá la caja** repitiendo el salto de caballo.\n- Cuando el rey quedó contra el **borde**, dejá de mover la dama y **traé tu rey**.\n- Con tu rey cerca, el mate sale solo (dama pegada protegida, o dama en el borde).\n\n**Cuidado con el ahogado**: si el rey rival queda sin jugadas y sin jaque, son tablas. Antes de mover, fijate que le quede al menos una casilla.',
          fen: '8/8/8/3k4/8/2Q5/8/4K3 w - - 0 1',
          formas: ['Gc3', 'Rd5'],
        },
        {
          tipo: 'jugada',
          texto: 'El rey negro ya está contra el borde y tu rey está cerca. Dá mate.',
          fen: '3k4/8/3K4/8/8/8/8/7Q w - - 0 1',
          solucion: ['#'],
          pista: 'La dama puede dar jaque por la fila 8, o pegarse al rey si está protegida.',
          explicacion: 'Con el rey enfrentado, cualquier jaque en la fila 8 es mate.',
        },
        {
          tipo: 'jugar',
          texto: 'Ahora contra Stockfish (que se va a defender lo mejor posible). Usá la técnica de la caja. Tenés **30 jugadas**.',
          fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1',
          objetivo: 'mate',
          jugadas: 30,
          pista: 'Primero achicá la caja con la dama a salto de caballo; cuando el rey esté en el borde, traé tu rey.',
        },
      ],
    },
    {
      id: 'mate-torre',
      titulo: 'Mate con rey y torre',
      resumen: 'Más lento que con dama: hay que usar bien el rey.',
      pasos: [
        {
          tipo: 'texto',
          titulo: 'Cómo dar mate con torre',
          texto:
            'Con rey y torre también se gana siempre, pero la torre sola no alcanza: **el rey trabaja tanto como la torre**.\n\n- Usá la torre para **cortar** al rey rival en un rectángulo.\n- Acercá tu rey. Cuando los reyes quedan **enfrentados** (en la misma columna o fila, con una casilla en el medio), un **jaque de torre** empuja al rival una fila más atrás.\n- Si el rey rival no se deja enfrentar, hacé una **jugada de espera** con la torre (moverla por la misma fila, lejos del rey).\n- Repetí hasta el borde: ahí, con los reyes enfrentados, el jaque es mate.',
          fen: '8/8/8/4k3/8/4K3/8/R7 w - - 0 1',
          formas: ['Ge3', 'Re5'],
        },
        {
          tipo: 'jugada',
          texto: 'Los reyes están enfrentados y el rival está en el borde. Dá mate.',
          fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1',
          solucion: ['Ra8#'],
          explicacion: 'El rey blanco tapa d7, e7 y f7, y la torre controla toda la fila 8.',
        },
        {
          tipo: 'jugar',
          texto: 'Contra Stockfish. Recordá: torre corta, rey se acerca, jaque cuando los reyes se enfrentan. Tenés **50 jugadas**.',
          fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
          objetivo: 'mate',
          jugadas: 50,
          pista: 'Si el rey rival se escapa de la oposición, hacé una jugada de espera con la torre.',
        },
      ],
    },
    {
      id: 'mate-dos-torres',
      titulo: 'Mate con dos torres (la escalera)',
      resumen: 'El mate más rápido de forzar.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Con dos torres (o dama y torre) no hace falta el rey: las torres van **"subiendo la escalera"**. Una corta una fila; la otra da jaque en la fila siguiente; la primera salta adelante, y así.\n\nSi el rey rival se acerca a una torre, **alejala hacia el otro costado** del tablero manteniendo la misma fila.',
          fen: '8/8/3k4/8/8/8/R7/1R4K1 w - - 0 1',
          formas: ['Ga2', 'Bb1'],
        },
        {
          tipo: 'jugar',
          texto: 'Dale mate a Stockfish con la escalera. Tenés **15 jugadas**.',
          fen: '8/8/3k4/8/8/8/8/R3K2R w - - 0 1',
          objetivo: 'mate',
          jugadas: 15,
        },
      ],
    },
    {
      id: 'mate-dos-alfiles',
      titulo: 'Mate con dos alfiles (avanzado)',
      resumen: 'Opcional: técnica de alfiles en paralelo.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Este mate es **opcional**: aparece poco en partidas. Pero practicarlo enseña a coordinar piezas.\n\nLos dos alfiles juntos, **uno al lado del otro**, forman una pared diagonal que el rey no puede cruzar. Con ayuda del rey, se empuja al rival hacia **una esquina** y ahí se da el mate. Cuidado con el ahogado.',
          fen: '8/8/8/4k3/8/3BB3/8/4K3 w - - 0 1',
          formas: ['Gd3h7', 'Ge3h6'],
        },
        {
          tipo: 'jugar',
          texto: 'Dale mate con los dos alfiles. Tenés **50 jugadas**.',
          fen: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1',
          objetivo: 'mate',
          jugadas: 50,
          pista: 'Alfiles juntos en el centro, rey cerca, y empujá hacia una esquina.',
        },
      ],
    },
  ],
};
