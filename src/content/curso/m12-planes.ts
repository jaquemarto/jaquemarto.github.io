// Módulo "Planes: práctica": posiciones típicas de aperturas conocidas para elegir el plan.
// Las posiciones salen de líneas de apertura estándar (armadas con desde()).
import type { Modulo } from '../tipos';
import { desde } from '../util';

const AISLADO = desde('1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Nf3 c5 5.cxd5 Nxd5 6.e3 Nc6 7.Bd3 cxd4 8.exd4 Be7 9.O-O O-O 10.Re1');
const INGLES = desde('1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O');
const CARO = desde('1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5');
const MURO = desde('1.d4 f5 2.c4 Nf6 3.g3 e6 4.Bg2 d5 5.Nf3 c6 6.O-O Bd6');
const LONDRES = desde('1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.Bg3 O-O 8.Bd3');
const MAROCZY = desde('1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6 5.c4 Bg7 6.Be3 Nf6 7.Nc3 O-O 8.Be2 d6 9.O-O');

export const planes: Modulo = {
  id: 'm12',
  titulo: '11. Planes: práctica',
  descripcion: 'Posiciones típicas de aperturas reales. En cada una: ¿qué plan corresponde, dónde van las piezas y qué ruptura buscar?',
  nivel: '1200 en adelante',
  lecciones: [
    {
      id: 'planes-centro-abierto',
      titulo: 'Práctica de planes 1: centros abiertos',
      resumen: 'Peón aislado, enroques opuestos y cadenas de peones.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'En estas prácticas no hay una jugada "correcta" que adivinar: hay que **leer la posición**. Para cada una, hacete las preguntas del plan:\n\n1. ¿Dónde están los reyes?\n2. ¿Cómo es la estructura de peones? ¿Hay debilidades?\n3. ¿Qué piezas están mal y dónde estarían mejor?\n4. ¿Qué ruptura de peones me conviene?',
        },
        {
          tipo: 'pregunta',
          texto: 'Las blancas tienen un **peón aislado** en d4 y piezas muy activas. ¿Cuál es su plan?',
          fen: AISLADO,
          formas: ['Gd4', 'Gf3e5', 'Gd3h7'],
          opciones: ['Atacar al rey: caballo a e5, dama y alfil contra h7, torre a la tercera fila', 'Cambiar todas las piezas cuanto antes', 'Defender el peón de d4 con todas las piezas y esperar'],
          correcta: 0,
          explicacion: 'El aislado da espacio y casillas (e5, c5) pero en el final es débil. Por eso el dueño busca **actividad y ataque** antes de que se cambien las piezas. Y si se puede, la ruptura [d5].',
        },
        {
          tipo: 'casilla',
          texto: 'En la misma posición, tocá la casilla ideal para el caballo blanco de f3.',
          fen: AISLADO,
          correctas: ['e5'],
          explicacion: 'e5: apoyado por el peón de d4, cerca del rey negro y sin peón rival que lo eche (el de f7 lo puede atacar con [f6], pero eso debilita a las negras).',
        },
        {
          tipo: 'pregunta',
          texto: 'Najdorf contra el Ataque Inglés: las blancas enrocaron largo y van a avanzar [g4–g5]. Jugás con negras. ¿Cuál es tu plan?',
          fen: INGLES,
          opciones: ['Atacar el rey blanco con [b5–b4] y la columna c, y buscar la ruptura [d5]', 'Defender el flanco de rey con [h6] y [g6]', 'Enrocar largo también'],
          correcta: 0,
          explicacion: 'Enroques opuestos = carrera. Las negras atacan con los peones del flanco de dama, y si logran [d5] el centro se abre a su favor. Defender pasivamente suele perder la carrera.',
          formas: ['Gb7b5', 'Gd6d5', 'Rg2g4'],
        },
        {
          tipo: 'casilla',
          texto: 'Caro-Kann Avance. Las negras ya jugaron [c5]. Tocá el peón blanco que es **la base** de la cadena.',
          fen: CARO,
          correctas: ['d4'],
          explicacion: 'La cadena blanca es d4–e5, y la base es d4. Por eso las negras atacan con [c5], [Nc6] y [Qb6] contra d4.',
        },
        {
          tipo: 'pregunta',
          texto: 'En la misma Caro-Kann, ¿por qué es importante que el alfil negro haya salido a f5 antes de [e6]?',
          fen: CARO,
          formas: ['Gf5'],
          opciones: ['Porque con [e6] quedaría encerrado detrás de la cadena e6–d5', 'Porque en f5 ataca al rey', 'No importa dónde esté'],
          correcta: 0,
          explicacion: 'Es la diferencia con la Francesa: ahí el alfil de c8 queda malo detrás de e6. En la Caro-Kann sale primero y después se cierra la cadena.',
        },
      ],
    },
    {
      id: 'planes-centro-cerrado',
      titulo: 'Práctica de planes 2: centros cerrados y sistemas',
      resumen: 'Holandesa Stonewall, Londres y Maroczy.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Con el centro cerrado o fijo, los planes duran mucho: casillas fuertes para los caballos, el alfil bueno contra el malo y las rupturas laterales.',
        },
        {
          tipo: 'casilla',
          texto: 'Holandesa Stonewall: las negras armaron el muro f5–e6–d5–c6. Tocá la casilla débil del centro que ningún peón negro puede controlar.',
          fen: MURO,
          correctas: ['e5'],
          explicacion: 'Con los peones negros en f5 y d5, la casilla **e5** no la puede atacar ningún peón negro: es un puesto avanzado para un caballo blanco ([Ne5]).',
        },
        {
          tipo: 'pregunta',
          texto: 'En la misma Stonewall, ¿qué alfil blanco conviene cambiar?',
          fen: MURO,
          opciones: ['El de casillas oscuras, por el alfil bueno de d6 de las negras', 'El de g2, que es malo', 'Ninguno'],
          correcta: 0,
          explicacion: 'Los peones negros están en casillas claras: su alfil de d6 (oscuro) es su mejor pieza, y el de c8 es malo. Cambiar tu alfil oscuro (con [Bf4]) por el de d6 deja a las negras con el alfil malo y las casillas oscuras débiles.',
        },
        {
          tipo: 'pregunta',
          texto: 'Sistema Londres: las blancas tienen todo desarrollado. ¿Cuál es un plan típico?',
          fen: LONDRES,
          opciones: ['[Ne5] y [f4]: caballo fuerte en e5 y ataque en el flanco de rey', 'Avanzar [b4–b5] en el flanco de dama', 'Jugar [e4] de inmediato aunque cuelgue un peón'],
          correcta: 0,
          explicacion: 'El caballo en e5 apoyado por [f4] es la idea más común del Londres: control del centro y base para atacar al rey con [Qf3], [g4] o [Rf3].',
          formas: ['Gf3e5', 'Gf2f4'],
        },
        {
          tipo: 'pregunta',
          texto: 'Maroczy: las blancas tienen peones en c4 y e4. ¿Para qué sirven?',
          fen: MAROCZY,
          opciones: ['Para impedir las rupturas negras [d5] y [b5] y ahogar a las negras sin espacio', 'Para atacar el rey negro con peones', 'No sirven para nada, son débiles'],
          correcta: 0,
          explicacion: 'Es un "cerrojo": las negras no tienen rupturas cómodas y sufren por falta de espacio. Por eso el plan negro es cambiar piezas (con [Nxd4] y [Be6]) y buscar rupturas laterales como [a5] y [f5].',
          formas: ['Gc4', 'Ge4', 'Rd6d5', 'Rb7b5'],
        },
      ],
    },
    {
      id: 'planes-finales',
      titulo: 'Práctica de planes 3: finales',
      resumen: 'Activar el rey, crear un pasado y cortar al rival.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'En el final los planes son más simples, pero hay que ejecutarlos sin errores. Los tres más comunes:\n\n- **Activar el rey** (llevarlo al centro o hacia los peones rivales).\n- **Crear un peón pasado** con la mayoría de peones.\n- **Activar la torre**: detrás del pasado o en la séptima.',
        },
        {
          tipo: 'pregunta',
          texto: 'Las damas y las piezas menores ya se cambiaron. ¿Qué hacés primero?',
          fen: '2r3k1/5ppp/p3p3/1p6/8/P3P3/1P3PPP/2R3K1 w - - 0 1',
          opciones: ['Cambiar las torres o activar la mía, y llevar el rey al centro', 'Avanzar peones del flanco de rey al azar', 'Dejar la torre en c1 y el rey en g1 hasta que el rival haga algo'],
          correcta: 0,
          explicacion: 'Con la columna c disputada, primero la torre (o cambiarla), y enseguida [Kf1–e2]. En el final, el rey centralizado decide muchas partidas.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés 3 peones contra 2 en el flanco de dama, y en el otro flanco están parejos. ¿Cuál es el plan?',
          fen: '6k1/pp3ppp/8/8/8/1P6/P1P2PPP/6K1 w - - 0 1',
          opciones: ['Avanzar la mayoría para crear un peón pasado, empezando por el peón sin oponente', 'Avanzar los peones del flanco de rey', 'Mover solo el rey'],
          correcta: 0,
          explicacion: 'La mayoría se convierte en un peón pasado. Regla práctica: adelante va **el peón que no tiene un peón rival enfrente** (el "candidato").',
        },
        {
          tipo: 'jugar',
          texto: 'Ponelo en práctica: tenés 3 contra 1 en el flanco de dama. Creá un peón pasado y coroná contra Stockfish.',
          fen: '8/p4ppp/8/4k3/8/1P2K3/P1P2PPP/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Avanzá la mayoría ([c4], [b4], [c5]…) con el rey cerca para frenar al rey negro. El pasado que se forme lo aleja de tus otros peones.',
        },
      ],
    },
  ],
};
