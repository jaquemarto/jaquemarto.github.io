// Módulo 6 — Estrategia: qué hacer cuando no hay táctica.
import type { Modulo } from '../tipos';
import { desde } from '../util';

export const estrategia: Modulo = {
  id: 'm6',
  titulo: '6. Estrategia y medio juego',
  descripcion: 'Planes, estructuras de peones, columnas abiertas, casillas débiles, alfil bueno y malo, ataque al rey y cuándo cambiar piezas.',
  nivel: '1200 en adelante',
  lecciones: [
    {
      id: 'plan',
      titulo: 'Cómo armar un plan',
      resumen: 'Cuando no hay táctica: mejorá tu peor pieza.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'La mayoría de las jugadas de una partida no son tácticas. Cuando no hay nada concreto, hacete estas preguntas **en orden**:\n\n- **¿Qué quiere hacer el rival?** (Su mejor plan, su amenaza. Esto se llama **profilaxis**.)\n- **¿Cuál es mi peor pieza?** Un alfil encerrado, un caballo en el borde, una torre sin columna. **Mejorala.**\n- **¿Dónde están las debilidades?** Peones aislados, casillas sin defensa, un rey expuesto. Apuntá tus piezas ahí.\n- **¿Qué ruptura de peones abre el juego a mi favor?**\n\nUn plan no tiene que ser genial: tiene que ser **coherente**. Un plan mediocre seguido con constancia le gana a jugar sin plan.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Na5 10.Bc2 c5 11.d4'),
        },
        {
          tipo: 'pregunta',
          texto: 'El caballo negro de a5 está en el borde, lejos del centro. ¿Qué tipo de plan es "llevarlo a c6 o a c4"?',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Na5 10.Bc2 c5 11.d4'),
          formas: ['Ra5', 'Ga5c6', 'Ga5c4'],
          opciones: ['Atacar al rey', 'Mejorar la peor pieza', 'Cambiar piezas para simplificar'],
          correcta: 1,
          explicacion: 'Un caballo en el borde controla la mitad de casillas. Reubicarlo es un plan simple y muy bueno.',
        },
      ],
    },
    {
      id: 'estructuras',
      titulo: 'Estructuras de peones',
      resumen: 'Peón aislado, doblado, retrasado, pasado y cadenas.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Los peones son el alma del ajedrez** (Philidor). Su estructura decide dónde van las piezas y qué planes hay. Las estructuras más comunes:\n\n- **Peón aislado**: sin peones vecinos en las columnas de al lado. Es débil (nadie lo defiende con peones) pero da espacio y actividad.\n- **Peones doblados**: dos peones en la misma columna. Suelen ser débiles, pero abren columnas.\n- **Peón retrasado**: quedó atrás de sus vecinos y no puede avanzar sin perderse.\n- **Peón pasado**: sin peones rivales que lo frenen. Un candidato a dama.\n- **Cadena de peones**: peones en diagonal que se protegen. Se ataca **la base**.',
        },
        {
          tipo: 'texto',
          titulo: 'El peón aislado de dama',
          texto:
            'En esta posición de la **Defensa Tarrasch**, las negras tienen un **peón aislado en d5**.\n\n- **Para las negras** (dueñas del aislado): actividad, piezas libres, la casilla e4 para un caballo y ataque al rey. Evitar cambios.\n- **Para las blancas**: bloquear el peón (una pieza en d4), cambiar piezas y atacarlo en el final, cuando ya no hay compensación.',
          fen: desde('1.d4 d5 2.c4 e6 3.Nc3 c5 4.cxd5 exd5 5.Nf3 Nc6 6.g3 Nf6 7.Bg2 Be7 8.O-O O-O 9.dxc5 Bxc5'),
          formas: ['Rd5', 'Gd4'],
        },
        {
          tipo: 'texto',
          titulo: 'La cadena de peones',
          texto:
            'En la **Francesa Avance**, las blancas tienen la cadena **d4–e5** y las negras **e6–d5**. Regla: **se ataca la base de la cadena**. Por eso las negras juegan [c5] (contra d4) y más tarde [f6] (contra e5); las blancas defienden d4 con [c3] y [Nf3].\n\nLas blancas tienen más espacio en el flanco de rey: su plan natural es atacar ahí.',
          fen: desde('1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6'),
          formas: ['Gd4', 'Ge5', 'Rc5d4', 'Rb6d4'],
        },
        {
          tipo: 'pregunta',
          texto: 'En una cadena de peones, ¿dónde conviene atacarla?',
          opciones: ['En la punta (el peón más adelantado)', 'En la base (el peón de más atrás)', 'Da igual'],
          correcta: 1,
          explicacion: 'Si cae la base, la cadena entera queda sin apoyo. La punta está defendida por los de atrás.',
        },
      ],
    },
    {
      id: 'columnas',
      titulo: 'Columnas abiertas y la séptima fila',
      resumen: 'Dónde van las torres.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una **columna abierta** no tiene peones. Es la autopista de las torres: la torre que la controla puede **entrar en el campo rival**, sobre todo a la **séptima fila** (la segunda del rival), donde ataca peones y encierra al rey.\n\n- Llevá tus torres a columnas abiertas o **semiabiertas** (sin peones propios).\n- **Doblá torres** (una detrás de la otra) para dominar la columna.\n- Una torre en séptima suele valer un peón. Dos torres en séptima ("cerdos en la séptima") suelen ganar.',
          fen: '6k1/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
          formas: ['Gb7', 'Rf7', 'Rg7', 'Rh7'],
        },
        {
          tipo: 'pregunta',
          texto: 'Terminaste de desarrollar y enrocaste. Hay una columna abierta en el centro y tus torres siguen en a1 y f1. ¿Qué hacés con ellas?',
          opciones: ['Las llevo a la columna abierta (y si puedo, las doblo)', 'Avanzo los peones a y h para "activarlas" por el costado', 'Las dejo: las torres juegan recién en el final'],
          correcta: 0,
          explicacion: 'Las torres pertenecen a las columnas abiertas. El que controla la columna abierta suele terminar entrando a la séptima.',
        },
      ],
    },
    {
      id: 'casillas-debiles',
      titulo: 'Casillas débiles y puestos avanzados',
      resumen: 'La casilla perfecta para un caballo.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una **casilla débil** (o **agujero**) es una casilla que **ningún peón rival puede atacar** nunca más. Si además está en el campo rival y la podés defender con un peón propio, es un **puesto avanzado**: el lugar ideal para un caballo, que desde ahí molesta y no lo pueden echar.\n\nEn la **Siciliana Sveshnikov**, las negras juegan [e5] y [b5]: ganan espacio y actividad, pero la casilla **d5** queda débil para siempre. Las blancas maniobran para poner un caballo ahí.',
          fen: desde('1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5 6.Ndb5 d6 7.Bg5 a6 8.Na3 b5'),
          formas: ['Gd5', 'Ga3c2', 'Gc2e3'],
        },
        {
          tipo: 'pregunta',
          texto: '¿Por qué un caballo en un puesto avanzado es tan fuerte?',
          opciones: ['Porque vale más que un alfil', 'Porque ningún peón lo puede echar y controla casillas clave del rival', 'Porque protege al rey'],
          correcta: 1,
          explicacion: 'Para sacarlo, el rival tiene que cambiarlo por una pieza, y muchas veces no tiene cuál.',
        },
      ],
    },
    {
      id: 'alfiles',
      titulo: 'Alfil bueno, alfil malo y la pareja de alfiles',
      resumen: 'Los peones deciden qué alfil es bueno.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un **alfil malo** tiene sus propios peones fijos en casillas **de su mismo color**: choca contra ellos y no tiene diagonales. Un **alfil bueno** tiene los peones propios en el otro color.\n\nEn la Francesa, el alfil de c8 de las negras es el clásico alfil malo: los peones de e6 y d5 están en casillas claras. Por eso las negras a veces lo cambian con [b6] y [Ba6], o lo sacan antes de jugar [e6].\n\nRegla práctica: **poné tus peones en el color contrario al de tu alfil**.',
          fen: desde('1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Bd7'),
          formas: ['Rd7', 'Re6', 'Rd5'],
        },
        {
          tipo: 'texto',
          titulo: 'La pareja de alfiles',
          texto:
            'Tener **los dos alfiles** contra alfil y caballo (o dos caballos) es una ventaja duradera, sobre todo en posiciones **abiertas** y en los **finales**: entre los dos controlan casillas de ambos colores.\n\nSi tenés la pareja: abrí el juego. Si la tiene el rival: mantené la posición cerrada y buscá casillas fuertes para tus caballos.',
          fen: '8/5k2/8/8/2B5/8/4B3/4K3 w - - 0 1',
        },
      ],
    },
    {
      id: 'ataque-rey',
      titulo: 'Ataque al rey',
      resumen: 'Cuándo atacar, con qué piezas y la tormenta de peones.',
      practica: ['kingsideAttack', 'exposedKing'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un ataque al rey funciona cuando tenés **más piezas cerca del rey rival que las que él tiene para defenderse**. Antes de atacar, contá.\n\n- **Abrí líneas** hacia el rey: columnas y diagonales.\n- **Sacrificios típicos**: en h7/h2 (alfil), en f7/f2, en g7/g2, en e6.\n- **Enroques opuestos** (uno corto, otro largo): se ataca con los **peones** (la "tormenta"), porque avanzar los peones no expone a tu propio rey. Gana el más rápido.\n- **Enroques del mismo lado**: se ataca con **piezas**; avanzar peones delante de tu rey es peligroso.',
          fen: desde('1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.Bc4 Bd7 10.O-O-O Rc8 11.Bb3'),
          formas: ['Gh2h4', 'Gg2g4', 'Ra7a5', 'Rb7b5'],
        },
        {
          tipo: 'pregunta',
          texto: 'Los reyes están enrocados en lados opuestos. ¿Con qué se ataca normalmente?',
          opciones: ['Con los peones del flanco del rey rival', 'Solo con la dama', 'Se espera a que ataque el rival'],
          correcta: 0,
          explicacion: 'Los peones que avanzan contra el rey rival no debilitan al propio (que está del otro lado). Es una carrera.',
        },
      ],
    },
    {
      id: 'cambios',
      titulo: 'Cuándo cambiar piezas',
      resumen: 'Cambiar no es neutro: elegí bien.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Cambiá piezas cuando:**\n\n- Vas **ganando material**: con menos piezas, tu ventaja pesa más.\n- El rival **ataca** a tu rey: cada cambio le saca atacantes.\n- Cambiás tu **pieza mala** por su **pieza buena**.\n- Tenés menos espacio: los cambios te dejan respirar.\n\n**Evitá cambiar cuando:**\n\n- Vas **perdiendo** o estás **atacando**.\n- Tenés **más espacio**: el rival está apretado y sufre.\n- El cambio **te deja débil** (por ejemplo, el alfil que defendía las casillas alrededor de tu rey).',
        },
        {
          tipo: 'pregunta',
          texto: 'Estás atacando al rey rival y te ofrecen cambiar damas. ¿Qué hacés?',
          opciones: ['Acepto: siempre conviene cambiar damas', 'Evito el cambio: la dama es mi mejor atacante', 'Me da igual'],
          correcta: 1,
          explicacion: 'Sin dama, la mayoría de los ataques se terminan. El que se defiende quiere cambiar; el que ataca, no.',
        },
      ],
    },
  ],
};
