// Ampliaciones de módulos y lecciones que ya existían: más ejemplos y lecciones nuevas,
// sin tocar los archivos originales. index.ts las suma al armar el curso.
import type { Leccion, Paso } from '../tipos';
import { desde } from '../util';

/** Pasos que se agregan al final de una lección existente (clave: id de la lección). */
export const PASOS_EXTRA: Record<string, Paso[]> = {
  horquilla: [
    {
      tipo: 'jugada',
      texto: 'Otra horquilla de caballo, la más clásica: el rey en e8 y la torre en a8.',
      fen: 'r3k3/6pp/8/3N4/8/8/PP4PP/4K3 w - - 0 1',
      solucion: ['Nc7+', 'Kd7', 'Nxa8'],
      explicacion: 'Desde c7 el caballo ataca e8 y a8 a la vez. Cuando veas un rey y una torre separados por un "salto de caballo", buscá la horquilla.',
    },
  ],
  enfilada: [
    {
      tipo: 'jugada',
      texto: 'El rey y la torre negros están en la misma fila. Dá jaque y comé lo que queda detrás.',
      fen: '8/8/8/8/2k4r/8/6K1/R7 w - - 0 1',
      solucion: ['Ra4+', 'Kd5', 'Rxh4'],
      explicacion: 'El rey tiene que salir de la fila 4 y la torre de h4 queda sin protección. Enfilada: atacar algo valioso que, al moverse, deja expuesto lo de atrás.',
    },
  ],
  descubierto: [
    {
      tipo: 'jugada',
      texto: 'Tu alfil de b2 está detrás del caballo, apuntando al rey de h8. Mové el caballo con jaque doble… y algo más.',
      fen: '7k/7p/3q4/4N3/2P5/8/1B3PPP/6K1 w - - 0 1',
      solucion: ['Nf7+', 'Kg8', 'Nxd6'],
      explicacion: 'Jaque del alfil (descubierto) y del caballo al mismo tiempo: el rey está obligado a moverse, y el caballo además atacaba la dama. Un jaque doble no se puede tapar ni comer.',
    },
  ],
};

/** Lecciones que se agregan al final de un módulo existente (clave: id del módulo). */
export const LECCIONES_EXTRA: Record<string, Leccion[]> = {
  m7: [
    {
      id: 'concreto-manda',
      titulo: 'Lo concreto manda sobre los principios',
      resumen: 'Cuándo romper las reglas que aprendiste.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            '"Desarrollá antes de mover la dama", "no muevas dos veces la misma pieza", "enrocá temprano"… Los principios sirven para jugar bien **cuando no hay nada concreto**. Pero hay una jerarquía:\n\n1. **Mates y amenazas de mate** (tuyas y del rival).\n2. **Ganar o perder material** por una táctica.\n3. **Principios** (desarrollo, centro, seguridad del rey, estructura).\n\nSi hay algo de un nivel más alto, **manda sobre los de abajo**. Un mate en 3 justifica mover la dama cinco veces. Ganar una pieza justifica dejar el rey en el centro una jugada más.',
        },
        {
          tipo: 'pregunta',
          texto: 'Estás en la jugada 6, todavía sin enrocar, y ves que moviendo la dama por tercera vez ganás una torre limpia. ¿Qué hacés?',
          opciones: ['La gano: una torre vale más que cualquier principio', 'Enroco primero, la torre puede esperar', 'Desarrollo un caballo'],
          correcta: 0,
          explicacion: 'Revisá que sea limpia (que no haya una respuesta que te gane algo a vos), y comé. Los principios ceden ante el material concreto.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tu plan es atacar en el flanco de dama, pero el rival acaba de amenazar mate en una jugada. ¿Qué hacés?',
          opciones: ['Defiendo el mate: después sigo con mi plan', 'Sigo con mi plan, es más importante', 'Cambio de plan y ataco en el flanco de rey'],
          correcta: 0,
          explicacion: 'Las amenazas concretas siempre van primero. El mejor plan del mundo no sirve si te dan mate.',
        },
      ],
    },
    {
      id: 'como-perder',
      titulo: 'Hábitos que hacen perder partidas',
      resumen: 'Los errores que no son de ajedrez, sino de cómo jugás.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Muchas derrotas no vienen de no saber, sino de **hábitos**. Los más comunes:\n\n- **Jugar rápido en partidas lentas**: si tenés 10 minutos, usalos. Las jugadas obvias también se revisan.\n- **"Ajedrez de esperanza"**: jugar una amenaza esperando que el rival no la vea, sin pensar qué pasa si la ve.\n- **No mirar la jugada del rival**: pensar solo en tu plan.\n- **Encadenar partidas después de perder** ("tilt"): enojado jugás peor. Cortá después de dos derrotas seguidas.\n- **Abandonar demasiado temprano**: en niveles de club, muchas posiciones "perdidas" se salvan.\n- **No revisar tus partidas**: repetís los mismos errores.',
        },
        {
          tipo: 'pregunta',
          texto: 'Perdiste tres partidas seguidas de 5 minutos y estás frustrado. ¿Qué es lo mejor para tu rating?',
          opciones: ['Cortar, descansar y revisar una de esas partidas', 'Jugar otra para recuperar los puntos', 'Bajar a partidas de 1 minuto'],
          correcta: 0,
          explicacion: 'Jugar enojado casi siempre empeora la racha. Revisar una partida, en cambio, convierte la derrota en aprendizaje.',
        },
        {
          tipo: 'pregunta',
          texto: 'Jugás una amenaza de mate en 1 sin revisar. Si el rival la ve, te come una pieza gratis. ¿Cómo se llama ese hábito?',
          opciones: ['Ajedrez de esperanza: no conviene', 'Ataque al rey: está bien', 'Presión psicológica: conviene siempre'],
          correcta: 0,
          explicacion: 'Una buena jugada tiene que funcionar **aunque el rival responda bien**. Si solo funciona si se equivoca, es una apuesta.',
        },
      ],
    },
  ],
  m5: [
    {
      id: 'rey-activo',
      titulo: 'El rey activo y sus viajes',
      resumen: 'En el final, el rey es una pieza de ataque.',
      practica: ['pawnEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'En el medio juego el rey se esconde. En el final, con pocas piezas y sin peligro de mate, **sale a pelear**: vale casi como una torre.\n\n- **Centralizalo** apenas se cambien las damas.\n- **Mandalo de viaje**: si hay peones rivales débiles lejos, el rey puede caminar hasta ellos y comérselos.\n- **Contá las jugadas**: antes de salir, calculá si el rival llega a hacer lo mismo del otro lado, o si su peón pasado corre más rápido.',
          fen: '8/p5pp/1p2k3/8/2K5/8/PP4PP/8 w - - 0 1',
          formas: ['Gc4b5', 'Gb5a6', 'Ra7', 'Rb6'],
        },
        {
          tipo: 'jugada',
          texto: 'Tu rey está más cerca del flanco de dama que el negro. Empezá el viaje.',
          fen: '8/p5pp/1p2k3/8/2K5/8/PP4PP/8 w - - 0 1',
          solucion: ['Kb5'],
          explicacion: 'De b5 a a6 y a7: los peones negros del flanco de dama caen. El rey negro llega tarde a defenderlos, y si se va al otro flanco tus peones están a tiempo.',
        },
        {
          tipo: 'jugar',
          texto: 'Ahora terminalo contra Stockfish: coroná un peón.',
          fen: '8/p5pp/1p2k3/8/2K5/8/PP4PP/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Rey a b5, a6 y a7. Después tus peones del flanco de dama corren solos.',
        },
      ],
    },
    {
      id: 'dama-contra-peon',
      titulo: 'Dama contra peón en séptima',
      resumen: 'Se gana… salvo con el peón de alfil o de torre.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un peón en séptima apoyado por su rey contra una dama sola: ¿se gana? Depende del peón.\n\n- **Peón central o de caballo**: se gana. Con jaques y clavadas obligás al rey a ponerse **delante** de su peón; esa jugada te da un tiempo para acercar tu rey. Repetís hasta que tu rey llega.\n- **Peón de alfil o de torre**: suelen ser **tablas**. El rey defensor se mete en la esquina y, si la dama come el peón o se acerca demasiado, queda **ahogado**.',
          fen: 'Q7/8/8/8/8/8/3pk3/7K w - - 0 1',
          formas: ['Rd2', 'Gd1'],
        },
        {
          tipo: 'jugar',
          texto: 'Peón de dama: se gana. Dale mate a Stockfish en **40 jugadas**.',
          fen: 'Q7/8/8/8/8/8/3pk3/7K w - - 0 1',
          objetivo: 'mate',
          jugadas: 40,
          pista: 'Primero [Qe4+]: jaques y clavadas hasta que el rey negro tenga que ponerse en d1. Ese tiempo es para acercar tu rey.',
        },
        {
          tipo: 'jugar',
          texto: 'Ahora te toca defender con negras el peón de **alfil**. El rey blanco está lejos: aguantá **15 jugadas**.',
          fen: '7K/8/8/8/8/3Q4/1kp5/8 b - - 0 1',
          objetivo: 'tablas',
          jugadas: 15,
          pista: 'Si la dama te echa del peón, andá a la esquina (a1): comer el peón de c2 te dejaría ahogado.',
        },
      ],
    },
    {
      id: 'material-insuficiente',
      titulo: 'Cuándo no alcanza el material',
      resumen: 'Qué piezas pueden dar mate solas y cuáles no.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Contra un rey solo, **no alcanzan** para dar mate:\n\n- **Rey y alfil.**\n- **Rey y caballo.**\n- **Rey y dos caballos**: hay posiciones de mate, pero el rival siempre puede evitarlas.\n\nSí alcanzan: dama, torre, dos alfiles, alfil y caballo (es difícil), y cualquier cosa más un peón que pueda coronar.\n\nEsto sirve **para defenderte**: si vas perdiendo, cambiar los peones del rival hasta dejarle una pieza menor sola son tablas.',
        },
        {
          tipo: 'pregunta',
          texto: 'Te queda un caballo y tu rival tiene solo el rey. ¿Qué pasa?',
          opciones: ['Tablas: un caballo solo no puede dar mate', 'Gano: el caballo da mate con ayuda del rey', 'Gano si el rey rival está en una esquina'],
          correcta: 0,
          explicacion: 'Ni con el rey rival en la esquina: con un caballo solo no existe ninguna posición de mate. Las reglas lo declaran tablas.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés un alfil y un peón de más, pero el rival tiene un caballo. Te ofrece cambiar tu último peón por su caballo. ¿Aceptás?',
          opciones: ['No: me quedaría solo el alfil y son tablas', 'Sí: siempre conviene cambiar cuando voy ganando', 'Da igual'],
          correcta: 0,
          explicacion: 'Sin peones, alfil contra nada no gana. Cuando vas ganando, cambiá **piezas**, pero cuidá tus últimos peones: son los que ganan la partida.',
        },
      ],
    },
  ],
  m4: [
    {
      id: 'amenazas-rival',
      titulo: 'Ver las tácticas del rival',
      resumen: 'La mitad de la táctica es ver lo que te quieren hacer.',
      practica: ['defensiveMove'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Muchas partidas no se pierden por no ver tu táctica, sino por no ver **la del rival**. Después de **cada** jugada suya, antes de pensar la tuya, hacete tres preguntas:\n\n- **¿Qué cambió?** ¿Qué pieza se movió y qué ataca ahora desde su nueva casilla?\n- **¿Qué destapó?** Al moverse, ¿abrió una línea para otra pieza (un alfil, una torre, la dama)?\n- **¿Qué jaques, capturas y amenazas tiene ahora?** Hacé la cuenta como si fuera tu turno… pero para él.',
        },
        {
          tipo: 'casilla',
          texto: 'El caballo blanco acaba de llegar a b5. Tocá la casilla donde amenaza dar una horquilla.',
          fen: 'r3kbnr/ppp2ppp/8/1N6/8/8/PPP2PPP/R1B1KB1R b KQkq - 0 1',
          correctas: ['c7'],
          explicacion: 'Desde c7 el caballo daría jaque al rey de e8 y atacaría la torre de a8. Hay que cubrir c7 (por ejemplo con [Bd6]) o mover el rey a d8.',
        },
        {
          tipo: 'pregunta',
          texto: 'Las blancas acaban de jugar [Ng5]. ¿Qué amenazan?',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5'),
          formas: ['Gg5f7', 'Gc4f7'],
          opciones: ['[Nxf7]: horquilla a la dama y la torre', '[Nxh7]: comer un peón', 'Nada: el caballo quedó colgado'],
          correcta: 0,
          explicacion: 'f7 está atacado por el caballo y el alfil y defendido solo por el rey. [Nxf7] atacaría la dama de d8 y la torre de h8. Por eso las negras juegan [d5] para tapar al alfil.',
        },
        {
          tipo: 'jugada',
          texto: 'Al revés: ahora el que tiene que castigar sos vos. La dama negra se comió el peón de b2 y quedó lejos de casa. Encontrá la jugada que la complica.',
          fen: desde('1.d4 d5 2.Bf4 c5 3.e3 Qb6 4.Nc3 Qxb2'),
          solucion: ['Nxd5'],
          pista: 'Un caballo en d5 mira a c7, y c7 está cubierta por tu alfil de f4.',
          explicacion: 'Amenazás [Nc7+] (horquilla de rey y torre) y además [Rb1] encierra a la dama. Las negras no pueden con todo.',
        },
      ],
    },
    {
      id: 'piezas-atrapadas',
      titulo: 'Piezas atrapadas',
      resumen: 'Una pieza sin casillas de escape vale mucho menos.',
      practica: ['trappedPiece'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una pieza está **atrapada** cuando la atacan y **todas sus casillas de escape** están controladas. No hace falta ganarla de inmediato: si no se puede escapar, la ganás después.\n\nLas víctimas más comunes:\n\n- El **alfil** que se mete a comer un peón en a7/h7 (o a2/h2) y queda encerrado con [b6] o [g6].\n- La **dama** que sale a comer peones lejanos (b2, b7).\n- El **caballo en el borde**, que tiene pocas salidas.\n- El **alfil** en b3 o a4 que queda atrapado por los peones del flanco de dama.',
        },
        {
          tipo: 'jugada',
          texto: 'La "trampa del arca de Noé". Jugás con negras: el alfil blanco de b3 está rodeado de tus peones. Encerralo.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4'),
          solucion: ['c5', 'Qc3', 'c4'],
          pista: 'El alfil de b3 solo tiene salida por la diagonal a2–g8 y por c4. Avanzá el peón de c dos veces.',
          explicacion: 'Con [c5] ganás tiempo sobre la dama y con [c4] el alfil queda encerrado: a2, c2 y d5 ya no le sirven. Lo ganás por un peón.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tu alfil puede comer el peón de a7. El rival juega después [b6]. ¿Qué pasa?',
          fen: 'r4rk1/pp3ppp/8/8/8/4B3/PP3PPP/R4RK1 w - - 0 1',
          formas: ['Re3a7', 'Gb7b6'],
          opciones: ['El alfil queda encerrado en a7 y lo pierdo', 'No pasa nada: vuelve por b8', 'Gano otro peón en b6'],
          correcta: 0,
          explicacion: 'Después de [Bxa7 b6] el alfil no tiene salida: b8 la cubre la torre de a8 y b6 está defendido. Un peón de ganancia, una pieza de pérdida. Antes de comer en el borde, mirá por dónde volvés.',
        },
      ],
    },
  ],
};
