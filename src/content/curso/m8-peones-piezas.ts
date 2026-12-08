// Módulo "Peones y piezas a fondo": qué hace fuerte o débil a cada peón y a cada pieza.
// Contenido propio: posiciones de aperturas conocidas (armadas con desde()) y diagramas simples.
import type { Modulo } from '../tipos';
import { desde } from '../util';

const NAJDORF_E5 = desde('1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3 Be6');
const KID = desde('1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7');
const CARLSBAD = desde('1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 c6 6.e3 Be7 7.Bd3 O-O 8.Qc2 Nbd7 9.Nf3 Re8 10.O-O Nf8');

export const peonesPiezas: Modulo = {
  id: 'm8',
  titulo: '7. Peones y piezas a fondo',
  descripcion: 'Peones retrasados, doblados e islas, rupturas, el peón pasado, y cómo sacarle el jugo a caballos, alfiles, torres y baterías.',
  nivel: '1000 → 1600',
  lecciones: [
    {
      id: 'peon-retrasado',
      titulo: 'El peón retrasado',
      resumen: 'El peón que se quedó atrás y la casilla que deja.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un **peón retrasado** es el que quedó **detrás de sus vecinos** y ya no puede ser defendido por otro peón. Si además no puede avanzar (porque la casilla de adelante está controlada por el rival), es una debilidad permanente.\n\nEl problema no es solo el peón: es **la casilla de adelante**. Nadie la puede atacar con peones, así que es un lugar perfecto para una pieza rival.\n\nAcá, en una Najdorf con [e5], el peón de **d6** es retrasado y la casilla **d5** quedó débil.',
          fen: NAJDORF_E5,
          formas: ['Rd6', 'Gd5'],
        },
        {
          tipo: 'casilla',
          texto: 'Tocá la casilla débil que dejó el peón retrasado de las negras (la que ningún peón negro puede controlar).',
          fen: NAJDORF_E5,
          correctas: ['d5'],
          explicacion: 'd5: los peones de c y e de las negras ya avanzaron y no pueden volver. Una pieza blanca ahí no se puede echar con peones.',
        },
        {
          tipo: 'texto',
          titulo: 'Cómo se juega contra un peón retrasado',
          texto:
            '1. **Bloquealo**: poné una pieza (ideal, un caballo) en la casilla de adelante. Así no avanza nunca.\n2. **Atacalo de frente**: si la columna está semiabierta, doblá torres y apuntale con la dama.\n3. **Cambiá las piezas que lo defienden** bien.\n\nY si el peón retrasado es **tuyo**: buscá **avanzarlo**. En cuanto logra dar el paso (acá, [d5] para las negras), deja de ser débil y muchas veces libera todo el juego.',
          fen: NAJDORF_E5,
          formas: ['Gc3d5', 'Gd1d5', 'Rd6'],
        },
        {
          tipo: 'pregunta',
          texto: 'Las negras logran jugar [d5] y cambiar ese peón. ¿Qué pasó con su debilidad?',
          fen: NAJDORF_E5,
          formas: ['Gd6d5'],
          opciones: ['Desapareció: el peón dejó de estar retrasado y d5 ya no es un agujero', 'Empeoró: ahora tienen un peón aislado', 'No cambia nada'],
          correcta: 0,
          explicacion: 'Por eso las blancas pelean tanto por d5: si las negras logran esa ruptura, igualan con facilidad.',
        },
        {
          tipo: 'pregunta',
          texto: 'En esta estructura (solo peones), ¿cuál es el peón retrasado de las blancas?',
          fen: '6k1/pp3ppp/8/2p1p3/2P1P3/3P4/PP3PPP/6K1 w - - 0 1',
          opciones: ['d3', 'c4', 'e4', 'b2'],
          correcta: 0,
          explicacion: 'El peón de d3 quedó atrás de c4 y e4: ningún peón lo puede proteger, y no puede avanzar porque d4 está controlada por los peones negros de c5 y e5. Y d4 es un agujero para las piezas negras.',
        },
      ],
    },
    {
      id: 'doblados-islas',
      titulo: 'Peones doblados e islas de peones',
      resumen: 'Contar islas y saber cuándo los doblados no importan.',
      practica: ['pawnEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una **isla de peones** es un grupo de peones en columnas vecinas, separado de los demás por columnas vacías. **Menos islas = estructura más sana**: cada isla necesita su propia defensa.\n\nAcá las blancas tienen **2 islas** (a-b-c y f-g-h) y las negras **3** (a-b, d y g-h). En un final, eso pesa.',
          fen: '6k1/pp4pp/3p4/8/8/8/PPP2PPP/6K1 w - - 0 1',
          formas: ['Ga2', 'Gb2', 'Gc2', 'Gf2', 'Gg2', 'Gh2', 'Ra7', 'Rb7', 'Rd6', 'Rg7', 'Rh7'],
        },
        {
          tipo: 'texto',
          titulo: 'Cómo contar sin equivocarse',
          texto:
            'Recorré las columnas de **a hasta h** y cortá cada vez que haya una columna **sin peones tuyos**. La fila en la que está cada peón no importa: solo las columnas.\n\nDos peones en la misma columna (**doblados**) cuentan como una sola isla.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Cuántas islas de peones tienen las blancas?',
          fen: '6k1/pp3ppp/8/8/8/2P1P3/P1P3PP/6K1 w - - 0 1',
          opciones: ['2', '3', '4'],
          correcta: 2,
          explicacion: 'Columna por columna: **a** | b vacía | **c** (doblados) | d vacía | **e** | f vacía | **g-h**. Son 4 islas: a, c, e y g-h. Una estructura así es muy difícil de defender en un final.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Y las negras, cuántas islas tienen en esta posición?',
          fen: '6k1/p1p2p1p/1p4p1/8/8/8/PP3PPP/6K1 w - - 0 1',
          opciones: ['1', '2', '3'],
          correcta: 1,
          explicacion: 'a-b-c están juntas (a7, b6, c7) y f-g-h también (f7, g6, h7). La columna d y la e están vacías: **2 islas**. Que los peones estén en filas distintas no importa, solo las columnas.',
        },
        {
          tipo: 'texto',
          titulo: 'Peones doblados: no siempre son malos',
          texto:
            'Dos peones en la misma columna se defienden mal y se mueven torpe. Pero a veces el precio vale la pena:\n\n- **Abren una columna** para tus torres.\n- **Controlan casillas centrales**.\n- Te dejan **la pareja de alfiles**.\n\nEn la Nimzoindia con [4.a3 Bxc3+ 5.bxc3], las blancas aceptan peones doblados en c a cambio de los dos alfiles y un centro fuerte. Es una de las estructuras más jugadas de la historia.',
          fen: desde('1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.a3 Bxc3+ 5.bxc3'),
          formas: ['Rc3', 'Rc4', 'Gc1', 'Gf1'],
        },
        {
          tipo: 'texto',
          titulo: 'La Española del Cambio',
          texto:
            'Después de [4.Bxc6 dxc6], las negras tienen peones doblados en c. A cambio tienen la pareja de alfiles y líneas abiertas.\n\nEl plan blanco es claro: cambiar piezas y llegar a un **final de peones**. Ahí las blancas tienen **4 contra 3** en el flanco de rey y pueden crear un peón pasado; las negras, con el peón doblado, no pueden hacer lo mismo del otro lado.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6'),
          formas: ['Rc6', 'Rc7', 'Ge4', 'Gf2', 'Gg2', 'Gh2'],
        },
        {
          tipo: 'jugar',
          texto: 'Mismo número de peones, pero los peones doblados de g no se pueden defender entre sí y tu rey está más activo. Coroná un peón contra Stockfish.',
          fen: '8/pp4p1/4k1p1/8/5K2/8/PP3PP1/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Atacá los peones doblados con el rey ([Kg5]): caen, y tus peones del flanco de rey pasan solos.',
        },
      ],
    },
    {
      id: 'rupturas-medio-juego',
      titulo: 'Rupturas de peones en el medio juego',
      resumen: 'Cómo abrir el juego donde a vos te conviene.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una **ruptura** es un avance de peón que **choca contra un peón rival** para abrir líneas. Es la forma principal de cambiar una posición trabada.\n\nTres preguntas para elegir tu ruptura:\n\n- **¿Dónde están mis piezas?** Rompé en el flanco donde tenés más fuerzas.\n- **¿Qué peón rival es la base de su cadena?** Atacalo.\n- **¿Qué columna se abre?** Que se abra para tus torres, no para las del rival.',
        },
        {
          tipo: 'pregunta',
          texto: 'India de Rey: las blancas cerraron el centro con [d5]. Las negras tienen más piezas cerca del flanco de rey. ¿Cuál es su ruptura típica?',
          fen: KID,
          opciones: ['[f5]: atacar la cadena blanca por el flanco de rey', '[c6]: abrir el flanco de dama', '[b5]: avanzar en el flanco de dama'],
          correcta: 0,
          explicacion: 'Con el centro cerrado, cada uno ataca donde apuntan sus peones. Los peones negros (d6–e5) apuntan al flanco de rey: [Nd7] o [Ne8] y después [f5], con ataque.',
          formas: ['Gf7f5'],
        },
        {
          tipo: 'pregunta',
          texto: 'En la misma posición, ¿cuál es la ruptura de las blancas?',
          fen: KID,
          opciones: ['[c5]: atacar la base d6 por el flanco de dama', '[f4]: en el flanco de rey', '[g4]: avanzar delante de su rey'],
          correcta: 0,
          explicacion: 'Los peones blancos (d5–e4) apuntan al flanco de dama. [b4] y [c5] abren la columna c contra d6. Es una carrera: quién llega primero.',
          formas: ['Gc4c5', 'Gb2b4'],
        },
        {
          tipo: 'pregunta',
          texto: 'Gambito de Dama, estructura Carlsbad. Las blancas tienen 2 peones en el flanco de dama (a y b) contra 3 negros (a, b, c). ¿Cuál es el plan clásico?',
          fen: CARLSBAD,
          opciones: ['El ataque de minoría: [b4–b5] para dejarle a las negras un peón débil en c6', 'Atacar con [g4–g5]', 'Esperar sin mover peones'],
          correcta: 0,
          explicacion: 'Con menos peones se ataca a la mayoría rival: después de [b5] y el cambio en c6, las negras quedan con un peón retrasado o aislado en la columna c semiabierta.',
          formas: ['Gb2b4', 'Gb4b5', 'Rc6'],
        },
        {
          tipo: 'texto',
          titulo: 'Mantener la tensión',
          texto:
            'Cuando dos peones se atacan (por ejemplo tu [d4] contra su [e5]), **no cambies apurado**. El que cambia primero suele **abrir el juego para el rival** o liberar su posición.\n\nCambiá solo si ganás algo concreto: una columna para tu torre, una casilla para tu pieza, o si el rival amenazaba cambiar en un momento peor para vos. Si no, dejá que sea él quien decida: muchas veces termina tomando una decisión que te favorece.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Na5 10.Bc2 c5 11.d4'),
          formas: ['Yd4e5', 'Yc5d4'],
        },
        {
          tipo: 'pregunta',
          texto: 'Francesa Avance. ¿Con qué rupturas atacan las negras la cadena blanca d4–e5?',
          fen: desde('1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3'),
          opciones: ['[c5] contra la base d4, y más adelante [f6] contra la punta e5', '[e5] y [d4]', 'Solo [g5]'],
          correcta: 0,
          explicacion: '[c5] ya está jugada: presiona la base. Cuando d4 cae o se cambia, [f6] termina de romper el centro.',
          formas: ['Gc5d4', 'Gf7f6'],
        },
      ],
    },
    {
      id: 'peon-pasado-medio',
      titulo: 'El peón pasado',
      resumen: 'Empujarlo, protegerlo y bloquearlo.',
      practica: ['advancedPawn', 'promotion'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un **peón pasado** no tiene peones rivales delante ni en las columnas vecinas: nada lo puede frenar salvo las piezas. Tres ideas para recordar:\n\n- **Los peones pasados hay que empujarlos.** Cada paso obliga al rival a usar piezas para frenarlo.\n- **Un pasado protegido** (defendido por otro peón) es casi como una pieza de más en el final.\n- **Para frenarlo, bloquealo**: poné una pieza justo delante. El mejor bloqueador es el **caballo**, porque sigue trabajando aunque esté bloqueando.',
          fen: '6k1/5ppp/8/2nP4/2P5/8/5PPP/6K1 w - - 0 1',
          formas: ['Gd5', 'Gc4d5', 'Rc5'],
        },
        {
          tipo: 'jugada',
          texto: '**La ruptura de tres contra tres.** Los reyes están lejos. Creá un peón pasado que corone.',
          fen: '8/ppp5/8/PPP4k/8/8/8/6K1 w - - 0 1',
          solucion: ['b6', 'cxb6', 'a6', 'bxa6', 'c6'],
          pista: 'Sacrificá el peón del medio.',
          explicacion: 'Si [1...axb6], entonces [2.c6] y [3.a6]... Siempre queda un peón que corre solo. Es un patrón para memorizar: peón del medio adelante, y después el que quedó libre.',
        },
        {
          tipo: 'jugada',
          texto: 'Tu peón está en b7. Desviá a la torre que lo vigila.',
          fen: '1r4k1/1P3ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1',
          solucion: ['Rc8+', 'Rxc8', 'bxc8=Q#|bxc8=R#'],
          explicacion: 'Jaque en c8: la torre negra está obligada a comer, y el peón corona con mate del pasillo.',
        },
        {
          tipo: 'pregunta',
          texto: 'Las negras tienen que frenar el peón pasado blanco de d5. ¿Qué pieza es la mejor bloqueadora en d6?',
          fen: '6k1/1n3ppp/8/3P4/8/8/4NPPP/6K1 b - - 0 1',
          opciones: ['Un caballo', 'La dama', 'El rey en el medio juego'],
          correcta: 0,
          explicacion: 'El caballo en d6 frena el peón y desde ahí ataca b5, c4, e4, f5. Una dama bloqueando es un desperdicio; el rey, en el medio juego, corre peligro.',
        },
        {
          tipo: 'jugar',
          texto: 'Tenés un peón pasado alejado en la columna a. Usalo para distraer al rey negro y coroná.',
          fen: '8/5pk1/6p1/8/P7/6P1/5PK1/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Avanzá el peón a: el rey negro tiene que ir a buscarlo, y tu rey se come los peones del otro lado.',
        },
      ],
    },
    {
      id: 'caballos',
      titulo: 'Los caballos',
      resumen: 'Centro, puestos avanzados y por qué odian el borde.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El caballo es una pieza **de corto alcance**: le cuesta cambiar de flanco y depende de tener buenas casillas.\n\n- **En el centro** controla hasta 8 casillas; **en el borde**, 4; **en la esquina**, 2.\n- Quiere **puntos de apoyo**: casillas defendidas por un peón propio que ningún peón rival pueda atacar.\n- Es mejor en **posiciones cerradas** (con muchos peones trabados), donde salta por encima y los alfiles se ahogan.',
          fen: '8/8/8/8/3N4/8/8/N7 w - - 0 1',
          formas: ['Gd4', 'Ga1'],
        },
        {
          tipo: 'estrellas',
          texto: 'Llevá el caballo desde la esquina hasta el puesto avanzado de d5 en la menor cantidad de jugadas.',
          fen: '8/8/8/8/8/8/8/N7 w - - 0 1',
          estrellas: ['d5'],
          maxJugadas: 3,
        },
        {
          tipo: 'estrellas',
          texto: 'La maniobra de la Española: el caballo de b1 viaja por d2 y f1 hasta g3, donde ayuda al flanco de rey. Pasá por las tres casillas.',
          fen: '8/8/8/8/8/8/8/1N6 w - - 0 1',
          estrellas: ['d2', 'f1', 'g3'],
          maxJugadas: 3,
        },
        {
          tipo: 'pregunta',
          texto: '¿Qué pieza menor es mejor en esta posición?',
          fen: '8/4b1k1/3p4/2pNp3/2P1P3/8/6K1/8 w - - 0 1',
          opciones: ['El caballo blanco', 'El alfil negro', 'Son iguales'],
          correcta: 0,
          explicacion: 'El caballo está en un puesto avanzado perfecto (d5, apoyado por c4 y e4, imposible de echar). El alfil negro es **malo**: sus peones c5, d6 y e5 están en casillas oscuras, como él, y lo encierran.',
          formas: ['Gd5', 'Re7'],
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés un caballo en a3 y el rival tiene un alfil, en una posición abierta con peones en los dos flancos. ¿Qué te conviene?',
          opciones: ['Llevar el caballo al centro cuanto antes', 'Dejarlo en a3: desde ahí defiende', 'Cambiar todos los peones para abrir más la posición'],
          correcta: 0,
          explicacion: 'En posiciones abiertas el alfil ya es más rápido. Un caballo en el borde es todavía más lento: centralizalo, y evitá abrir más el juego.',
        },
      ],
    },
    {
      id: 'alfiles-a-fondo',
      titulo: 'Los alfiles: fianchetto y alfiles de distinto color',
      resumen: 'Diagonales largas, posiciones abiertas y finales que son tablas.',
      practica: ['bishopEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El alfil es una pieza **de largo alcance**: le gustan las **posiciones abiertas** y las **diagonales largas**.\n\nEl **fianchetto** ([g3] y [Bg2], o [b3] y [Bb2]) pone el alfil en la diagonal más larga del tablero: desde g2 mira hasta a8. Además protege al rey enrocado.\n\nOjo: si cambiás ese alfil, las casillas que cubría (f3, h3, g2) quedan débiles alrededor de tu rey.',
          fen: desde('1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O'),
          formas: ['Gg2a8'],
        },
        {
          tipo: 'jugada',
          texto: 'Tu alfil de g2 está tapado por tu propio caballo. Destapalo con ganancia.',
          fen: 'r4rk1/5ppp/8/3N4/8/6P1/5PBP/6K1 w - - 0 1',
          solucion: ['Ne7+', 'Kh8', 'Bxa8'],
          explicacion: 'El caballo salta con jaque y el alfil queda mirando a la torre de a8. Un ataque descubierto por la diagonal larga.',
        },
        {
          tipo: 'texto',
          titulo: 'Alfiles de distinto color',
          texto:
            'Si a cada uno le queda **un alfil** y corren por **colores distintos**, pasan dos cosas opuestas:\n\n- **En el final**, son muy **tablas**: el que se defiende pone sus peones en el color de su alfil y bloquea con el alfil las casillas que el otro no puede atacar. Hasta con **dos peones de menos** se puede empatar.\n- **En el medio juego**, favorecen **al que ataca**: su alfil ataca casillas que el alfil rival nunca puede defender. Es como jugar con una pieza de más.',
          fen: '8/5k2/4p1p1/3pP1P1/3P1K2/8/1B6/5b2 w - - 0 1',
          formas: ['Gb2', 'Rf1'],
        },
        {
          tipo: 'jugar',
          texto: 'Tenés **un peón menos**, pero los alfiles son de distinto color. Aguantá **20 jugadas** sin perder.',
          fen: '8/8/3k4/2p2p1p/1pP2P2/1P2K3/3B4/5b2 w - - 0 1',
          objetivo: 'tablas',
          jugadas: 20,
          pista: 'Tu alfil corre por casillas oscuras: usalo para vigilar las casillas por donde avanzarían los peones negros, y mantené tu rey cerca de tus peones.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés la pareja de alfiles contra alfil y caballo. ¿Qué tipo de posición te conviene buscar?',
          opciones: ['Abierta: cambiar peones del centro', 'Cerrada: trabar todos los peones', 'Da igual'],
          correcta: 0,
          explicacion: 'Con líneas abiertas, los dos alfiles dominan el tablero desde lejos. En posiciones cerradas el caballo salta y los alfiles chocan con los peones.',
        },
      ],
    },
    {
      id: 'torres-a-fondo',
      titulo: 'Las torres: columnas semiabiertas y elevar la torre',
      resumen: 'Torres activas, detrás del pasado y de paseo por la tercera fila.',
      practica: ['rookEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Además de las columnas abiertas, las torres quieren:\n\n- **Columnas semiabiertas**: sin peones propios, con un peón rival para presionar. En la Siciliana, la columna **c** es la autopista de las negras.\n- **Conectarse**: sin piezas entre ellas, se defienden mutuamente.\n- **Elevarse**: una torre que sube a la tercera fila ([Re1–e3–g3] o [Ra1–a3–h3]) puede cambiar de flanco y sumarse al ataque.',
          fen: desde('1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e6 7.f3 b5 8.Qd2 Nbd7 9.g4 Bb7 10.O-O-O Rc8'),
          formas: ['Gc8c3', 'Rc3'],
        },
        {
          tipo: 'texto',
          titulo: 'La torre elevada',
          texto:
            'Cuando el centro está cerrado, una torre en la primera fila no tiene columnas. La solución es **subirla**: de e1 a e3 y de ahí a h3 o g3, delante del rey rival.\n\nEn esta posición, la torre de e3 se pasa a h3. Junto con la dama de c2, que ya apunta a h7, el ataque contra el enroque se vuelve muy peligroso.',
          fen: 'r1bq1rk1/pp3ppp/2n5/3pP3/3P4/4R3/PPQ2PPP/5RK1 w - - 0 1',
          formas: ['Ge3h3', 'Yh3h7', 'Yc2h7'],
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés un peón pasado en la columna a y una torre. ¿Dónde va la torre?',
          fen: '7r/8/8/P5k1/8/8/6K1/4R3 w - - 0 1',
          opciones: ['Detrás del peón (en la columna a, atrás)', 'Delante del peón, en a8', 'Al costado, en la columna b'],
          correcta: 0,
          explicacion: 'Regla de Tarrasch: **las torres van detrás de los peones pasados**, propios o rivales. Detrás del peón, la torre lo empuja y gana fuerza a medida que avanza; delante, se queda trabada.',
        },
        {
          tipo: 'jugar',
          texto: 'Dos torres en la séptima contra el rey. Dá mate en menos de **10 jugadas**.',
          fen: '6k1/RR3p1p/6p1/8/8/8/5PPP/6K1 w - - 0 1',
          objetivo: 'mate',
          jugadas: 10,
          pista: 'Comé el peón de f7 o h7 y llevá una torre a la octava; la otra corta la séptima.',
        },
      ],
    },
    {
      id: 'baterias',
      titulo: 'Baterías y coordinación',
      resumen: 'Dos piezas en la misma línea pegan el doble.',
      practica: ['kingsideAttack'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una **batería** son dos piezas que atacan **por la misma línea**, una detrás de la otra:\n\n- **Dama y alfil** en una diagonal (la clásica contra h7 o h2).\n- **Dos torres** dobladas en una columna.\n- **Dama y torre** en una columna o fila.\n- El **"cañón de Alekhine"**: dos torres y la dama atrás, las tres en la misma columna.\n\nUna batería **duplica** la fuerza sobre la casilla de destino: si el rival la defiende una sola vez, cae. Acá la dama de d3 y el alfil de c2 apuntan juntos a h7.',
          fen: 'r4rk1/ppp2ppp/8/8/8/3Q4/PPB2PPP/R4RK1 w - - 0 1',
          formas: ['Gc2h7'],
        },
        { tipo: 'jugada', texto: 'La batería está lista y h7 solo lo defiende el rey. Dá mate.', fen: 'r4rk1/ppp2ppp/8/8/8/3Q4/PPB2PPP/R4RK1 w - - 0 1', solucion: ['Qxh7#'], explicacion: 'La dama entra a h7 y el alfil de atrás la protege: el rey no la puede comer.' },
        {
          tipo: 'jugada',
          texto: 'La casilla h7 está atacada por tu alfil y tu dama (desde líneas distintas) y defendida por el caballo de f6. Sacá al defensor y dá mate.',
          fen: 'r2q1rk1/ppp2ppp/5n2/6B1/8/3B3Q/PPP2PPP/R4RK1 w - - 0 1',
          solucion: ['Bxf6', 'gxf6|Qxf6', 'Qxh7#'],
          explicacion: 'Sin el caballo, h7 queda defendido solo por el rey, y la dama entra protegida por el alfil. Si las negras no recapturan, quedaste con una pieza de más.',
        },
        {
          tipo: 'pregunta',
          texto: 'Querés armar una batería contra h7 con dama y alfil. ¿Cuál va adelante?',
          opciones: ['El alfil adelante, la dama atrás', 'La dama adelante, el alfil atrás', 'Da igual'],
          correcta: 1,
          explicacion: 'Para **dar mate en h7** la dama va adelante: es la que entra a h7, y el alfil de atrás la protege. Si el alfil va adelante, al llegar a h7 da jaque pero no mate.',
        },
      ],
    },
  ],
};
