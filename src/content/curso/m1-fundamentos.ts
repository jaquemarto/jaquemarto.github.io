// Módulo 1 — Fundamentos: el tablero, cómo se mueve cada pieza y las reglas.
import type { Modulo } from '../tipos';
import { desde } from '../util';

const VACIO = '8/8/8/8/8/8/8/8 w - - 0 1';
const INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export const fundamentos: Modulo = {
  id: 'm1',
  titulo: '1. Fundamentos',
  descripcion: 'El tablero, cómo se mueve cada pieza, jaque, jaque mate, tablas, jugadas especiales y cómo se anotan las partidas.',
  nivel: 'Nunca jugué → 300',
  lecciones: [
    {
      id: 'tablero',
      titulo: 'El tablero y las casillas',
      resumen: 'Filas, columnas, diagonales y el nombre de cada casilla.',
      pasos: [
        {
          tipo: 'texto',
          titulo: '64 casillas',
          texto:
            'El tablero tiene **64 casillas**: 8 **columnas** (de la *a* a la *h*, de izquierda a derecha) y 8 **filas** (del *1* al *8*, de abajo hacia arriba, mirando desde las blancas).\n\nCada casilla se nombra con su columna y su fila: la casilla marcada es **e4**. Aprender los nombres es clave: así se anotan las jugadas y así vas a poder leer cualquier libro o curso.',
          fen: VACIO,
          formas: ['Ge4'],
        },
        {
          tipo: 'texto',
          titulo: 'Columnas, filas y diagonales',
          texto:
            'La flecha amarilla recorre la **columna e** (de e1 a e8). La azul recorre la **fila 4** (de a4 a h4). La verde es una **diagonal**: casillas del mismo color unidas por las puntas (a1–h8).\n\nLas torres se mueven por columnas y filas; los alfiles, por diagonales; la dama, por las tres.',
          fen: VACIO,
          formas: ['Ye1e8', 'Ba4h4', 'Ga1h8'],
        },
        { tipo: 'casilla', texto: 'Tocá la casilla **e4**.', correctas: ['e4'], explicacion: 'Columna e, fila 4.' },
        { tipo: 'casilla', texto: 'Ahora tocá **d5**.', correctas: ['d5'], explicacion: 'e4 y d5 son dos de las cuatro casillas centrales.' },
        { tipo: 'casilla', texto: 'Tocá **a1**, la esquina de abajo a la izquierda.', correctas: ['a1'], explicacion: 'Ahí empieza una torre blanca.' },
        { tipo: 'casilla', texto: 'Tocá **h8**.', correctas: ['h8'], explicacion: 'La esquina opuesta: ahí empieza una torre negra.' },
        { tipo: 'casilla', texto: 'Tocá **f7**. (Ojo: es una casilla famosa: al principio de la partida es la más débil de las negras.)', correctas: ['f7'], explicacion: 'Al empezar, f7 solo la defiende el rey negro.' },
        { tipo: 'casilla', texto: 'Tocá **c3**.', correctas: ['c3'], explicacion: 'Ahí suele ir el caballo blanco del lado de la dama.' },
        {
          tipo: 'texto',
          titulo: 'La posición inicial',
          texto:
            'Así empieza toda partida. Las blancas abajo, las negras arriba. Dos reglas para armarlo bien:\n\n- **Casilla blanca a la derecha**: la esquina de abajo a la derecha (h1) tiene que ser clara.\n- **La dama va en su color**: dama blanca en casilla blanca (d1), dama negra en casilla negra (d8).\n\nSiempre empiezan las **blancas**, y se mueve de a una pieza por turno.',
          fen: INICIAL,
          formas: ['Gd1', 'Gd8', 'Yh1'],
        },
        {
          tipo: 'pregunta',
          texto: '¿Qué color tiene que tener la casilla de abajo a la derecha?',
          fen: INICIAL,
          opciones: ['Clara (blanca)', 'Oscura (negra)', 'Da igual'],
          correcta: 0,
          explicacion: '"Blanca a la derecha". Si está al revés, el rey y la dama quedan cambiados.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Quién mueve primero?',
          opciones: ['Las blancas', 'Las negras', 'Se sortea cada vez'],
          correcta: 0,
          explicacion: 'Siempre empiezan las blancas. Lo que se sortea es quién juega con blancas.',
        },
      ],
    },
    {
      id: 'torre',
      titulo: 'La torre',
      resumen: 'Se mueve en línea recta, por filas y columnas.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'La **torre** se mueve en línea recta, **por filas y columnas**, todas las casillas que quiera, mientras no haya nada en el camino. **No puede saltar** piezas.\n\nSi en el camino hay una pieza rival, puede **comerla** (ocupa su casilla y la saca del tablero). Una torre vale **5 puntos**.',
          fen: '8/8/8/8/3R4/8/8/8 w - - 0 1',
          formas: ['Gd4d8', 'Gd4d1', 'Gd4a4', 'Gd4h4'],
        },
        { tipo: 'estrellas', texto: 'Llevá la torre a todas las estrellas. Tratá de usar la menor cantidad de jugadas.', fen: '8/8/8/8/8/8/8/R7 w - - 0 1', estrellas: ['a5', 'e5', 'e8'], maxJugadas: 3 },
        { tipo: 'estrellas', texto: 'Otra vez, en este orden te conviene pensar el camino antes.', fen: '8/8/8/8/8/8/8/7R w - - 0 1', estrellas: ['h6', 'c6', 'c2', 'f2'], maxJugadas: 4 },
        { tipo: 'estrellas', texto: 'Ahora hay peones tuyos en el camino: la torre no puede saltarlos.', fen: '8/8/8/8/P7/8/8/R2P4 w - - 0 1', estrellas: ['c3', 'h3', 'h8'], maxJugadas: 4 },
        { tipo: 'estrellas', texto: 'Comé los peones negros (llegar a su casilla es comerlos).', fen: '8/1p4p1/8/8/8/8/1R6/8 w - - 0 1', estrellas: ['b7', 'g7'], maxJugadas: 2 },
        {
          tipo: 'pregunta',
          texto: '¿Puede la torre saltar por encima de otra pieza?',
          opciones: ['Sí, siempre', 'No, nunca', 'Solo si es para comer'],
          correcta: 1,
          explicacion: 'Ninguna pieza salta, salvo el caballo.',
        },
      ],
    },
    {
      id: 'alfil',
      titulo: 'El alfil',
      resumen: 'Se mueve en diagonal y nunca cambia de color.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El **alfil** se mueve en **diagonal**, todas las casillas que quiera, sin saltar. Vale **3 puntos**.\n\nComo siempre va en diagonal, **nunca cambia de color de casilla**: cada bando tiene un alfil de casillas claras y uno de casillas oscuras.',
          fen: '8/8/8/8/3B4/8/8/8 w - - 0 1',
          formas: ['Gd4h8', 'Gd4a7', 'Gd4a1', 'Gd4g1'],
        },
        { tipo: 'estrellas', texto: 'Llevá el alfil a las estrellas.', fen: '8/8/8/8/8/8/8/2B5 w - - 0 1', estrellas: ['e3', 'g5', 'd8'], maxJugadas: 3 },
        { tipo: 'estrellas', texto: 'Otro recorrido.', fen: '8/8/8/8/8/8/8/5B2 w - - 0 1', estrellas: ['b5', 'e8', 'h5'], maxJugadas: 3 },
        { tipo: 'estrellas', texto: 'Comé los dos peones.', fen: '8/8/2p5/8/8/5p2/8/7B w - - 0 1', estrellas: ['f3', 'c6'], maxJugadas: 2 },
        {
          tipo: 'pregunta',
          texto: 'Este alfil está en f1 (casilla clara). ¿Puede llegar alguna vez a e5?',
          fen: '8/8/8/8/8/8/8/5B2 w - - 0 1',
          formas: ['Re5'],
          opciones: ['Sí, en dos jugadas', 'No: e5 es una casilla oscura', 'Sí, pero solo comiendo'],
          correcta: 1,
          explicacion: 'El alfil de casillas claras nunca puede pisar una oscura. Por eso un alfil solo controla la mitad del tablero.',
        },
      ],
    },
    {
      id: 'dama',
      titulo: 'La dama',
      resumen: 'La pieza más poderosa: torre + alfil.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'La **dama** combina la torre y el alfil: se mueve en **línea recta y en diagonal**, todas las casillas que quiera. Es la pieza más fuerte: vale **9 puntos**.\n\nJustamente por ser tan valiosa, hay que cuidarla: perder la dama casi siempre es perder la partida.',
          fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1',
          formas: ['Gd4d8', 'Gd4d1', 'Gd4a4', 'Gd4h4', 'Gd4h8', 'Gd4a7', 'Gd4a1', 'Gd4g1'],
        },
        { tipo: 'estrellas', texto: 'Llevá la dama a las estrellas.', fen: '8/8/8/8/8/8/8/3Q4 w - - 0 1', estrellas: ['d6', 'h2', 'a2', 'a8'], maxJugadas: 4 },
        { tipo: 'estrellas', texto: 'Comé los cuatro peones.', fen: '8/1p3p2/8/8/8/1p3p2/8/3Q4 w - - 0 1', estrellas: ['b3', 'b7', 'f7', 'f3'], maxJugadas: 4 },
        {
          tipo: 'pregunta',
          texto: '¿Cuánto vale la dama?',
          opciones: ['3 puntos', '5 puntos', '9 puntos', 'Es invaluable, como el rey'],
          correcta: 2,
          explicacion: 'Nueve puntos: casi como dos torres (10).',
        },
      ],
    },
    {
      id: 'rey',
      titulo: 'El rey',
      resumen: 'Una casilla en cualquier dirección. Nunca puede quedar atacado.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El **rey** se mueve **una sola casilla** en cualquier dirección. Es la pieza más importante: el objetivo del juego es atraparlo (darle **jaque mate**).\n\nEl rey **nunca puede ir a una casilla atacada** por el rival, y por eso dos reyes jamás pueden quedar pegados.',
          fen: '8/8/8/8/3K4/8/8/8 w - - 0 1',
          formas: ['Gc5', 'Gd5', 'Ge5', 'Gc4', 'Ge4', 'Gc3', 'Gd3', 'Ge3'],
        },
        { tipo: 'estrellas', texto: 'Llevá el rey por todas las estrellas.', fen: '8/8/8/8/8/8/8/4K3 w - - 0 1', estrellas: ['e2', 'f3', 'g4', 'g5', 'f6'], maxJugadas: 5 },
        {
          tipo: 'pregunta',
          texto: 'Los reyes están en e4 y e6. ¿Puede el rey blanco ir a e5?',
          fen: '8/8/4k3/8/4K3/8/8/8 w - - 0 1',
          formas: ['Re5'],
          opciones: ['Sí', 'No: quedaría pegado al otro rey', 'Solo si da jaque'],
          correcta: 1,
          explicacion: 'e5 está "atacada" por el rey negro. Los reyes siempre quedan con al menos una casilla de distancia.',
        },
      ],
    },
    {
      id: 'caballo',
      titulo: 'El caballo',
      resumen: 'Se mueve en "L" y es la única pieza que salta.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El **caballo** se mueve en forma de **"L"**: dos casillas en una dirección y una hacia el costado. Es la **única pieza que salta** por encima de las demás. Vale **3 puntos**.\n\nUn truco: el caballo **siempre cambia de color** de casilla. Desde el centro llega a 8 casillas; desde una esquina, solo a 2. Por eso se dice: *"caballo en el borde, caballo que se pierde"*.',
          fen: '8/8/8/8/3N4/8/8/8 w - - 0 1',
          formas: ['Gc6', 'Ge6', 'Gf5', 'Gf3', 'Ge2', 'Gc2', 'Gb3', 'Gb5'],
        },
        { tipo: 'estrellas', texto: 'Llevá el caballo a las estrellas.', fen: '8/8/8/8/8/8/8/1N6 w - - 0 1', estrellas: ['c3', 'd5', 'f6', 'h7'], maxJugadas: 4 },
        { tipo: 'estrellas', texto: 'Esta es más difícil: pensá el camino.', fen: '8/8/8/8/8/8/8/6N1 w - - 0 1', estrellas: ['g3', 'e4'], maxJugadas: 3 },
        { tipo: 'estrellas', texto: 'El caballo está rodeado de peones propios… pero salta.', fen: '8/8/8/8/8/2PPP3/2PNP3/2PPP3 w - - 0 1', estrellas: ['e4', 'c5'], maxJugadas: 2 },
        {
          tipo: 'pregunta',
          texto: 'El caballo está en d4, en el centro. ¿A cuántas casillas puede ir?',
          fen: '8/8/8/8/3N4/8/8/8 w - - 0 1',
          opciones: ['4', '6', '8', '12'],
          correcta: 2,
          explicacion: 'Ocho. En el borde son 4, y en la esquina solo 2: los caballos rinden mucho más en el centro.',
        },
      ],
    },
    {
      id: 'peon',
      titulo: 'El peón',
      resumen: 'Avanza derecho, come en diagonal y puede coronar.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El **peón** avanza **una casilla hacia adelante** (nunca hacia atrás). En su **primer movimiento** puede avanzar **una o dos**. Vale **1 punto**.\n\nLo raro: **come en diagonal**, una casilla hacia adelante. Y si tiene una pieza justo enfrente, queda **bloqueado**: no puede comer derecho.',
          fen: '8/8/8/8/8/8/4P3/8 w - - 0 1',
          formas: ['Ge2e3', 'Ge2e4'],
        },
        { tipo: 'estrellas', texto: 'Llevá el peón a las estrellas.', fen: '8/8/8/8/8/8/4P3/8 w - - 0 1', estrellas: ['e4', 'e5'], maxJugadas: 2 },
        { tipo: 'estrellas', texto: 'Comé los peones negros (en diagonal).', fen: '8/8/8/2p5/3p4/8/4P3/8 w - - 0 1', estrellas: ['d4', 'c5'], maxJugadas: 3 },
        {
          tipo: 'texto',
          titulo: 'Coronación',
          texto:
            'Cuando un peón llega a la **última fila**, se **corona**: se cambia por una dama, torre, alfil o caballo (casi siempre, dama). Un peón que corona pasa de valer 1 a valer 9: por eso los peones avanzados son tan peligrosos.',
          fen: '8/4P3/8/8/8/8/8/8 w - - 0 1',
          formas: ['Ge7e8'],
        },
        { tipo: 'estrellas', texto: 'Coroná el peón y después usá tu nueva dama para llegar a la otra estrella.', fen: '8/4P3/8/8/8/8/8/8 w - - 0 1', estrellas: ['e8', 'a4'], maxJugadas: 2 },
        {
          tipo: 'pregunta',
          texto: 'El peón blanco de e4 tiene un peón negro justo enfrente, en e5. ¿Qué puede hacer?',
          fen: '8/8/8/4p3/4P3/8/8/8 w - - 0 1',
          opciones: ['Comer el peón de e5', 'Nada: está bloqueado', 'Saltarlo'],
          correcta: 1,
          explicacion: 'El peón no come hacia adelante. Los dos quedan trabados.',
        },
      ],
    },
    {
      id: 'valor-piezas',
      titulo: 'Capturas y valor de las piezas',
      resumen: 'Cuánto vale cada pieza y cómo no regalar material.',
      practica: ['hangingPiece'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Valor de las piezas** (memorizalo, lo vas a usar en cada jugada):\n\n- Peón: **1**\n- Caballo: **3**\n- Alfil: **3**\n- Torre: **5**\n- Dama: **9**\n- Rey: no tiene precio (si lo atrapan, perdiste)\n\nCuando cambiás piezas, sumá y restá. La mayoría de las partidas entre principiantes se decide por **material regalado**: piezas que quedan sin defensa (**colgadas**).',
          fen: INICIAL,
        },
        {
          tipo: 'pregunta',
          texto: 'Entregás tu torre (5) y a cambio te comés un caballo y un peón del rival (3 + 1). ¿Cómo quedaste?',
          opciones: ['Gané material', 'Perdí 1 punto', 'Quedamos iguales'],
          correcta: 1,
          explicacion: 'Diste 5 y recibiste 4: perdiste un punto. A eso se le llama "perder la calidad" (torre por pieza menor).',
        },
        {
          tipo: 'jugada',
          texto: 'La dama negra quedó **sin defensa** en la columna de tu torre. Comela.',
          fen: '4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1',
          solucion: ['Rxd5'],
          explicacion: 'Nueve puntos gratis. Antes de cada jugada, mirá: ¿el rival dejó algo sin defender?',
        },
        {
          tipo: 'jugada',
          texto: 'Tu caballo puede comer tres cosas distintas. ¿Cuál es la mejor?',
          fen: '4k3/8/3r4/6p1/4N3/2n5/8/4K3 w - - 0 1',
          solucion: ['Nxd6+'],
          pista: 'Compará los valores: peón (1), caballo (3), torre (5).',
          explicacion: 'La torre vale más y además nadie puede recapturar. Siempre elegí la captura que más gana.',
        },
        {
          tipo: 'jugada',
          texto: 'El peón de d5 parece gratis… pero está **defendido** por el peón de e6. Encontrá otra pieza negra que sí esté colgada y comela.',
          fen: '4k3/8/4p3/3p4/n7/8/8/3QK3 w - - 0 1',
          guiada: true, solucion: ['Qxa4+'],
          pista: 'Mirá las diagonales de tu dama.',
          explicacion: 'Si comías en d5, el peón de e6 se comía tu dama: cambiabas 9 por 1. En cambio el caballo de a4 no tenía defensa.',
        },
      ],
    },
    {
      id: 'jaque',
      titulo: 'Jaque',
      resumen: 'Cuando atacan a tu rey hay que salir sí o sí. Tres maneras.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Dar **jaque** es atacar al rey rival. Cuando te dan jaque, **estás obligado a salir** en esa misma jugada. Hay tres formas:\n\n- **Mover el rey** a una casilla segura.\n- **Tapar**: poner una pieza en el medio.\n- **Comer** la pieza que da jaque.\n\nAcá la torre blanca da jaque al rey negro por la columna e.',
          fen: '4k3/8/8/8/8/8/8/4R1K1 b - - 0 1',
          formas: ['Re1e8'],
        },
        {
          tipo: 'jugada',
          texto: 'La dama negra te da jaque, pegada a tu rey… pero está **sola**. Salí del jaque **comiéndola**.',
          fen: '4k3/8/8/8/8/8/3q4/4K3 w - - 0 1',
          solucion: ['Kxd2'],
          explicacion: 'El rey también puede comer, siempre que la pieza no esté defendida.',
        },
        {
          tipo: 'jugada',
          texto: 'La torre negra te da jaque por la primera fila. Tu rey no tiene casillas libres. Salí **tapando** el jaque.',
          fen: '6k1/8/8/8/3R4/8/5PPP/r5K1 w - - 0 1',
          solucion: ['Rd1'],
          explicacion: 'La torre se pone en el medio. Fijate que los peones de f2, g2 y h2 encierran a tu rey: es la debilidad de la primera fila (lo vas a ver mucho).',
        },
        {
          tipo: 'jugada',
          texto: 'Ahora salí del jaque **moviendo el rey**.',
          fen: '4k3/7R/8/8/8/8/8/r3K3 w - - 0 1',
          solucion: ['Ke2|Kd2|Kf2'],
          explicacion: 'Cualquier casilla fuera de la primera fila sirve.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Se puede ignorar un jaque y hacer otra jugada?',
          opciones: ['Sí, si la otra jugada es mejor', 'No: hay que salir del jaque sí o sí', 'Solo si también das jaque'],
          correcta: 1,
          explicacion: 'Nunca se puede dejar al rey en jaque. Por eso las jugadas que dan jaque son tan fuertes: obligan al rival.',
        },
      ],
    },
    {
      id: 'jaque-mate',
      titulo: 'Jaque mate y rey ahogado',
      resumen: 'Cómo se gana una partida… y la trampa del ahogado.',
      practica: ['mateIn1'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Jaque mate**: el rey está en jaque y **no tiene ninguna forma de salir** (no puede moverse, tapar ni comer). La partida termina y gana quien dio el mate.\n\nAcá la torre en a8 da jaque y el rey negro está encerrado por sus propios peones: es mate. Se llama **mate del pasillo**.',
          fen: 'R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1',
          formas: ['Ra8g8'],
        },
        {
          tipo: 'jugada',
          texto: 'Dá jaque mate en una jugada.',
          fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
          solucion: ['Ra8#'],
          explicacion: 'Mate del pasillo: el rey no tiene escapatoria porque sus peones le tapan la salida.',
        },
        {
          tipo: 'jugada',
          texto: 'Dá jaque mate. Tu rey ayuda.',
          fen: '7k/8/6K1/8/8/8/Q7/8 w - - 0 1',
          solucion: ['#'],
          pista: 'El rey blanco ya controla g7 y h7. Falta controlar la fila 8.',
          explicacion: 'La dama controla toda la fila 8 y tu rey tapa las casillas de escape.',
        },
        {
          tipo: 'texto',
          titulo: 'Rey ahogado = tablas',
          texto:
            'Cuidado: si el rival **no está en jaque** pero **no tiene ninguna jugada legal**, es **rey ahogado** y la partida termina en **tablas** (empate).\n\nAcá juegan negras: el rey no está en jaque, pero no puede moverse a ningún lado. Tablas. Es el error más doloroso cuando ibas ganando.',
          fen: 'k7/8/1Q6/8/8/8/8/7K b - - 0 1',
          formas: ['Ra8'],
        },
        {
          tipo: 'pregunta',
          texto: 'En esta posición juegan negras. ¿Qué pasa?',
          fen: 'k7/8/1Q6/8/8/8/8/7K b - - 0 1',
          opciones: ['Ganan blancas: es jaque mate', 'Tablas: es rey ahogado', 'Las negras pueden mover el rey a b8'],
          correcta: 1,
          explicacion: 'Sin jaque y sin jugadas legales: ahogado.',
        },
        {
          tipo: 'jugada',
          texto: 'Dá mate **sin ahogar** al rey negro. (Hay jugadas que parecen buenas y son tablas.)',
          fen: 'k7/8/2K5/8/8/8/8/1Q6 w - - 0 1',
          solucion: ['#'],
          pista: 'La dama tiene que dar jaque desde una casilla donde tu rey la proteja.',
          explicacion: '♕b7 es mate: la dama está protegida por tu rey. Si jugabas ♕b6, era ahogado.',
        },
      ],
    },
    {
      id: 'especiales',
      titulo: 'Enroque, captura al paso y coronación',
      resumen: 'Las tres jugadas especiales.',
      pasos: [
        {
          tipo: 'texto',
          titulo: 'El enroque',
          texto:
            'El **enroque** es la única jugada en la que se mueven dos piezas: el **rey se mueve dos casillas** hacia una torre y **la torre salta al otro lado** del rey.\n\n- **Corto** (hacia h): el rey va a g1 y la torre a f1.\n- **Largo** (hacia a): el rey va a c1 y la torre a d1.\n\nSirve para poner el rey a salvo y sacar la torre al juego. Condiciones: ni el rey ni esa torre se movieron antes, no hay nada en el medio, **no estás en jaque**, y el rey no pasa ni cae en una casilla atacada.',
          fen: 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1',
          formas: ['Ge1g1', 'Be1c1'],
        },
        {
          tipo: 'jugada',
          texto: 'Enrocá corto (mové el rey dos casillas hacia la derecha).',
          fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1',
          guiada: true, solucion: ['O-O'],
          explicacion: 'El rey queda protegido por sus peones y la torre ya está lista para jugar.',
        },
        {
          tipo: 'jugada',
          texto: 'Ahora enrocá largo.',
          fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1',
          guiada: true, solucion: ['O-O-O'],
          explicacion: 'En el enroque largo la torre queda en la columna d, muy activa.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Podés enrocar para escapar de un jaque?',
          opciones: ['Sí, es una buena forma de salir', 'No: estando en jaque no se puede enrocar'],
          correcta: 1,
          explicacion: 'Primero hay que salir del jaque de otra manera.',
        },
        {
          tipo: 'texto',
          titulo: 'Captura al paso',
          texto:
            'Si un peón rival avanza **dos casillas** desde su posición inicial y queda **al lado** de un peón tuyo, podés comerlo **como si hubiera avanzado una sola**. Solo vale en la jugada inmediatamente siguiente.\n\nAcá las negras acaban de jugar d7–d5, pasando al lado de tu peón de e5.',
          fen: desde('1.e4 h6 2.e5 d5'),
          formas: ['Re5d6'],
        },
        {
          tipo: 'jugada',
          texto: 'Comé el peón de d5 **al paso** (tu peón va a d6).',
          fen: desde('1.e4 h6 2.e5 d5'),
          guiada: true, solucion: ['exd6'],
          explicacion: 'El peón negro desaparece aunque tu peón no cayó en su casilla. Rara, pero es regla.',
        },
        {
          tipo: 'jugada',
          texto: 'Coroná el peón (elegí la dama cuando aparezca el menú).',
          fen: '8/4P3/8/8/8/2k5/8/4K3 w - - 0 1',
          guiada: true, solucion: ['e8=Q'],
          explicacion: 'Ahora tenés una dama nueva. Podés tener más de una dama al mismo tiempo.',
        },
      ],
    },
    {
      id: 'tablas',
      titulo: 'Las tablas (empates)',
      resumen: 'Ahogado, repetición, 50 jugadas y material insuficiente.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una partida puede terminar en **tablas** (empate) de varias formas:\n\n- **Rey ahogado**: el que mueve no está en jaque y no tiene jugadas legales.\n- **Triple repetición**: la misma posición se repite tres veces.\n- **Regla de las 50 jugadas**: 50 jugadas de cada bando sin capturas ni movimientos de peón.\n- **Material insuficiente**: nadie puede dar mate (rey contra rey, rey y alfil contra rey, rey y caballo contra rey).\n- **Acuerdo**: los dos jugadores aceptan.\n\nSi vas perdiendo, buscá tablas. Si vas ganando, ¡evitalas!',
          fen: '8/8/4k3/8/8/2B5/8/4K3 w - - 0 1',
        },
        {
          tipo: 'pregunta',
          texto: 'Te queda **rey y alfil** contra el rey solo del rival. ¿Podés dar mate?',
          fen: '8/8/4k3/8/8/2B5/8/4K3 w - - 0 1',
          opciones: ['Sí, con paciencia', 'No: es tablas por material insuficiente'],
          correcta: 1,
          explicacion: 'Un alfil solo (o un caballo solo) no alcanza para dar mate.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Y con **rey y torre** contra rey?',
          opciones: ['Sí, se puede forzar el mate', 'No, también es tablas'],
          correcta: 0,
          explicacion: 'Rey y torre (o rey y dama) siempre dan mate con la técnica correcta. La vas a aprender en el módulo de mates.',
        },
        {
          tipo: 'pregunta',
          texto: 'Vas perdiendo por mucho material. ¿Qué te conviene buscar?',
          opciones: ['Abandonar enseguida', 'Trampas de ahogado o jaques que repitan la posición', 'Cambiar todas las piezas'],
          correcta: 1,
          explicacion: 'Mientras el rival no te dé mate, hay chances. Muchas partidas se salvan con un ahogado o un jaque perpetuo.',
        },
      ],
    },
    {
      id: 'notacion',
      titulo: 'Cómo se anotan las jugadas',
      resumen: 'La notación algebraica: para leer aperturas, libros y análisis.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Cada jugada se escribe con la **letra de la pieza + la casilla a la que va**. En esta app usamos **figuritas** (♔ rey, ♕ dama, ♖ torre, ♗ alfil, ♘ caballo), que se entienden en cualquier idioma. Los **peones no llevan letra**: solo la casilla.\n\nEjemplos: [e4] (peón a e4), [Nf3] (caballo a f3), [Bc4] (alfil a c4).\n\nEn castellano las letras son R (rey), D (dama), T (torre), A (alfil) y C (caballo). En inglés: K, Q, R, B, N. Vas a ver las dos.',
          fen: INICIAL,
        },
        {
          tipo: 'texto',
          texto:
            'Símbolos:\n\n- **x** = captura: [Nxe5] (el caballo come en e5). Si come un peón, se pone su columna: [exd5].\n- **+** = jaque. **#** = jaque mate.\n- **O-O** = enroque corto. **O-O-O** = enroque largo.\n- **=** = coronación: [e8=Q].\n- **!** buena jugada, **?** error, **??** error grave.\n\nLas jugadas se numeran de a pares: [1.e4 e5 2.Nf3 Nc6] = primero blancas e4, negras e5; después caballo blanco a f3, caballo negro a c6.',
          fen: desde('1.e4 e5 2.Nf3 Nc6'),
        },
        {
          tipo: 'pregunta',
          texto: '¿Qué significa [Nxe5+]?',
          opciones: ['El caballo come en e5 y da jaque', 'El caballo va a e5 y da mate', 'Un peón come en e5'],
          correcta: 0,
          explicacion: 'x = come, + = jaque.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Cómo se anota el enroque largo?',
          opciones: ['O-O', 'O-O-O', 'Kc1'],
          correcta: 1,
          explicacion: 'Tres ceros para el largo (la torre recorre tres casillas), dos para el corto.',
        },
        { tipo: 'jugada', texto: 'Jugá [1.e4].', fen: INICIAL, guiada: true, solucion: ['e4'], explicacion: 'Peón de rey dos casillas: la jugada más popular de la historia.' },
        { tipo: 'jugada', texto: 'Las negras respondieron [1...e5]. Ahora jugá [2.Nf3].', fen: desde('1.e4 e5'), guiada: true, solucion: ['Nf3'], explicacion: 'El caballo ataca el peón de e5. Ya sabés leer una apertura.' },
        { tipo: 'jugada', texto: 'Después de [2...Nc6], jugá [3.Bc4].', fen: desde('1.e4 e5 2.Nf3 Nc6'), guiada: true, solucion: ['Bc4'], explicacion: 'Esta es la **Apertura Italiana**. La vas a estudiar a fondo en la sección Aperturas.' },
      ],
    },
  ],
};
