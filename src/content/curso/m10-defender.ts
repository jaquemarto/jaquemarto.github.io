// Módulo "Defender": aguantar un ataque, salvar posiciones con material de menos
// y resistir cuando la posición es peor.
import type { Modulo } from '../tipos';

export const defender: Modulo = {
  id: 'm10',
  titulo: '9. Defender',
  descripcion: 'Cómo frenar un ataque al rey, cómo salvar medio punto con material de menos (jaque perpetuo, ahogado, fortalezas) y cómo resistir una posición peor.',
  nivel: '1000 → 1800',
  lecciones: [
    {
      id: 'defender-rey',
      titulo: 'Defender al rey',
      resumen: 'Traer piezas, no mover peones y devolver material a tiempo.',
      practica: ['defensiveMove'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Cuando te atacan el rey, el instinto es entrar en pánico. Estas reglas te ordenan:\n\n- **No muevas los peones del enroque** si no es imprescindible: cada avance crea un gancho o una casilla débil.\n- **Traé defensores**: un caballo a f6 (o f8), un alfil que tape la diagonal, una torre a la tercera fila.\n- **Cambiá a los atacantes**, sobre todo la **dama**: sin ella, la mayoría de los ataques se apagan.\n- **Contraatacá en el centro**: si el rival vació el centro para atacar, golpeá ahí.\n- **Devolvé material** si hace falta: es mejor quedar con un peón de menos que recibir mate.',
        },
        {
          tipo: 'jugada',
          texto: 'Te hicieron el regalo griego y la dama blanca amenaza [Qh7#]. Jugás con negras: frená el ataque aunque cueste material.',
          fen: 'r1bq1rk1/pp1n1pp1/2n1p3/2ppP1NQ/1b1P4/2N5/PPP2PPP/R1B2RK1 b - - 3 3',
          solucion: ['Qxg5'],
          pista: '¿Qué pieza blanca es la que hace posible el mate?',
          explicacion: 'Entregás la dama por el caballo y el alfil, pero el ataque desaparece. Cualquier otra jugada pierde: [Re8] o [Nf6] terminan en mate en pocas jugadas.',
        },
        {
          tipo: 'pregunta',
          texto: 'Te atacan el enroque y tenés la opción de cambiar damas. ¿Qué hacés?',
          opciones: ['Cambio: la dama es la pieza más peligrosa del ataque', 'No cambio: necesito la dama para contraatacar', 'Avanzo los peones del enroque para echar a sus piezas'],
          correcta: 0,
          explicacion: 'El que defiende quiere cambiar, y la dama primero. Avanzar los peones del enroque suele abrir líneas para el atacante.',
        },
        {
          tipo: 'pregunta',
          texto: 'Las blancas tienen un alfil en d3 y la dama en c2 apuntando a h7, y vos tenés un caballo en d7. ¿Cuál es la defensa más sana?',
          fen: 'r1bq1rk1/pp1n1ppp/4p3/8/3P4/3B1N2/PPQ2PPP/R1B2RK1 b - - 0 1',
          formas: ['Rd3h7', 'Gd7f6'],
          opciones: ['[Nf6]: traer un defensor que cubra h7', '[g6]: tapar la diagonal con un peón', '[h6]: dar aire al rey'],
          correcta: 0,
          explicacion: 'El caballo en f6 es el mejor defensor del enroque corto: cubre h7, h5, g4 y d5. Mover peones del enroque también tapa la amenaza, pero deja debilidades para siempre.',
        },
      ],
    },
    {
      id: 'defender-con-menos',
      titulo: 'Salvar la partida con material de menos',
      resumen: 'Jaque perpetuo, fortalezas y cambiar peones, no piezas.',
      practica: ['equality'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Perdiste material. No abandones: muchísimas partidas se salvan. Las herramientas:\n\n- **Jaque perpetuo**: si podés dar jaque para siempre, son tablas.\n- **Ahogado**: con el rey sin movimientos, entregar tus últimas piezas puede dejar al rival sin forma de ganar.\n- **Fortalezas**: posiciones que el rival no puede romper aunque tenga más material (alfiles de distinto color, alfil del color equivocado con peón de torre).\n- **Cambiá peones, no piezas**: cuantos menos peones queden, más difícil es ganar. Sin peones, una pieza de más muchas veces no alcanza.\n- **Activá todo y complicá**: el rival también se equivoca.',
        },
        {
          tipo: 'jugada',
          texto: 'Jugás con negras y estás perdido: las torres blancas amenazan mate. Pero el rey blanco está desnudo. Salvá medio punto.',
          fen: '7k/RR4pp/8/2q5/8/6PP/1B5K/8 b - - 0 1',
          solucion: ['Qf2+', 'Kh1', 'Qf1+|Qe1+', 'Kh2', 'Qf2+|Qe2+'],
          pista: 'Buscá un jaque que deje al rey sin más que dos casillas.',
          explicacion: 'El rey blanco solo puede ir y venir entre h1 y h2, y la dama lo persigue: **jaque perpetuo**, tablas. Si las negras jugaban cualquier otra cosa, perdían.',
        },
        {
          tipo: 'texto',
          titulo: 'El alfil del color equivocado',
          texto:
            'Rey, alfil y **peón de torre** contra rey: si el alfil **no controla la casilla de coronación**, el rey que defiende se mete en la esquina y no hay forma de sacarlo. Son tablas aunque el rival tenga un alfil y un peón de más.\n\nAcá el peón negro corona en **h1** (casilla clara) y el alfil negro es de **casillas oscuras**: nunca va a poder echar a tu rey de h1.',
          fen: '8/8/8/8/3b3p/4k3/6K1/8 w - - 0 1',
          formas: ['Gh1', 'Rd4'],
        },
        {
          tipo: 'jugar',
          texto: 'Defendé esta fortaleza contra Stockfish durante **15 jugadas**. Tu rey solo tiene que quedarse cerca de h1.',
          fen: '8/8/8/8/3b3p/4k3/6K1/8 w - - 0 1',
          objetivo: 'tablas',
          jugadas: 15,
          pista: 'Mové el rey entre g1, h1 y h2. Si te alejás de la esquina, el peón corona.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés una pieza de menos y te ofrecen dos cambios: uno de torres o uno de peones. ¿Cuál te conviene?',
          opciones: ['El de peones: con menos peones es más difícil ganar', 'El de torres: así hay menos piezas', 'Ninguno, nunca hay que cambiar'],
          correcta: 0,
          explicacion: 'El que va perdiendo cambia **peones**; el que va ganando cambia **piezas**. Si se cambian todos los peones, una pieza menor de más ni siquiera alcanza para dar mate.',
        },
        {
          tipo: 'jugar',
          texto: 'Final de torres con **un peón menos**. Tu torre activa detrás del peón pasado del rival es la clave. Aguantá **20 jugadas**.',
          fen: 'R7/5pk1/6p1/7p/p6P/6P1/r4PK1/8 w - - 0 1',
          objetivo: 'tablas',
          jugadas: 20,
          pista: 'Mantené la torre atacando el peón de a4 desde atrás o desde el costado, y el rey cerca de tus peones. No te pongas pasivo.',
        },
      ],
    },
    {
      id: 'posicion-peor',
      titulo: 'Resistir una posición peor',
      resumen: 'Material igual, pero el rival está mejor. Cómo no empeorar.',
      practica: ['defensiveMove'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'A veces el material está parejo pero tu posición es claramente peor: menos espacio, una pieza mala, una debilidad. Para resistir:\n\n- **No crees debilidades nuevas.** Un rival que tiene una sola debilidad para atacar casi nunca gana; con dos, sí.\n- **Cambiá su mejor pieza** (ese caballo en tu casilla débil, ese alfil que domina la diagonal).\n- **Pensá qué quiere el rival** (profilaxis) y adelantate a su plan.\n- **Buscá actividad**: una pieza pasiva defiende, una activa genera problemas.\n- **Cambiá la naturaleza de la posición** si hace falta: un sacrificio de calidad o de peón que te dé actividad suele ser mejor que esperar a que te aplasten.',
        },
        {
          tipo: 'pregunta',
          texto: 'El rival tiene un caballo enorme en d5, en un agujero de tu posición. Vos tenés un alfil malo. ¿Qué buscás?',
          opciones: ['Cambiar mi alfil (o cualquier pieza) por ese caballo', 'Dejarlo ahí y atacar en el otro flanco', 'Mover peones para echarlo, aunque cree más debilidades'],
          correcta: 0,
          explicacion: 'Si no lo podés echar con peones, cambialo. Darías tu peor pieza por su mejor pieza: un gran negocio.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tu posición es incómoda pero sólida. El rival no tiene ningún plan claro. ¿Qué hacés?',
          opciones: ['Mejorar mis piezas con calma y no crear debilidades', 'Atacar ya, aunque no tenga piezas preparadas', 'Mover peones para "hacer algo"'],
          correcta: 0,
          explicacion: 'Las posiciones peores se pierden más por impaciencia que por la presión del rival. Esperar bien también es una habilidad.',
        },
        {
          tipo: 'jugar',
          texto: 'Final de torres con un peón menos. No ganás nada quedándote pasivo: activá la torre y el rey. Aguantá **20 jugadas**.',
          fen: '8/5pk1/6p1/p6p/7P/6P1/r4PK1/4R3 w - - 0 1',
          objetivo: 'tablas',
          jugadas: 20,
          pista: 'Llevá la torre detrás del peón de a5 (a la columna a, o a la séptima para molestar). Una torre activa vale un peón.',
        },
      ],
    },
  ],
};
