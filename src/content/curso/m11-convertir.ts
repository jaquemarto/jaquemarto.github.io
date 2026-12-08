// Módulo "Ganar las partidas ganadas": convertir ventajas de material o de posición.
import type { Modulo } from '../tipos';
import { desde } from '../util';

export const convertir: Modulo = {
  id: 'm11',
  titulo: '10. Ganar las partidas ganadas',
  descripcion: 'Simplificar cuando vas ganando, cuándo conviene atacar, cómo aprovechar una posición dominante y cómo no dejar escapar una ventaja que dura una jugada.',
  nivel: '1000 → 1800',
  lecciones: [
    {
      id: 'convertir-simplificando',
      titulo: 'Convertir simplificando',
      resumen: 'Con material de más: cambiá piezas y apagá el contrajuego.',
      practica: ['endgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Ganar material es la mitad del trabajo. La otra mitad es **convertirlo** sin dar chances. La receta:\n\n- **Cambiá piezas, no peones.** Con menos piezas en el tablero, tu ventaja pesa proporcionalmente más y el rival tiene menos con qué complicar.\n- **Antes de cada jugada, mirá el contrajuego del rival**: jaques, amenazas, su peón pasado. Apagarlo vale más que ganar otro peón.\n- **Buscá el final ganado**: si un cambio te deja un final de peones ganado, hacelo.\n- **No te apures.** Ganar en 60 jugadas seguras es mejor que arriesgar todo en 30.',
        },
        {
          tipo: 'jugada',
          texto: 'Tenés un peón de más en el flanco de dama, lejos de los demás. ¿Cuál es la forma más simple de ganar?',
          fen: '3r4/4kppp/8/8/P7/8/5PPP/3R2K1 w - - 0 1',
          solucion: ['Rxd8'],
          explicacion: 'Cambiás las torres y queda un final de peones con un **peón pasado alejado**: el rey negro tendrá que ir a frenarlo y el tuyo se come los peones del flanco de rey. Con las torres en el tablero, ganar sería mucho más largo.',
        },
        {
          tipo: 'jugar',
          texto: 'Ahora jugalo contra Stockfish: coroná un peón.',
          fen: '3k4/5ppp/8/8/P7/8/5PPP/6K1 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Avanzá el peón a para alejar al rey negro, y llevá tu rey al flanco de rey a comer peones.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés una torre de más, pero el rival tiene un peón pasado en séptima y te da jaques. ¿Qué es lo primero?',
          opciones: ['Frenar el peón y los jaques, aunque devuelva algo de material', 'Atacar su rey para terminar rápido', 'Comer otro peón para tener más ventaja'],
          correcta: 0,
          explicacion: 'Con una torre de más, devolver un poco para quedar sin riesgos sigue ganando fácil. Lo único que puede salvar al rival es su contrajuego: apagalo primero.',
        },
        {
          tipo: 'jugar',
          texto: 'Tenés un caballo de más. Ganá contra Stockfish (nivel medio): comé peones o coroná.',
          fen: '6k1/5ppp/8/8/8/5N2/5PPP/6K1 w - - 0 1',
          objetivo: 'ganar',
          nivel: 6,
          pista: 'Primero el rey al centro. Después usá rey y caballo juntos para atacar peones.',
        },
      ],
    },
    {
      id: 'convertir-atacando',
      titulo: 'Convertir atacando',
      resumen: 'A veces el camino más corto es el mate.',
      practica: ['kingsideAttack', 'mateIn2'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Simplificar no es la única forma de ganar. Si tenés material de más **y** el rey rival está débil, muchas veces lo más rápido es **atacar**: tenés más piezas que él para la pelea.\n\nY no te enamores del material: **devolverlo para dar mate** o para entrar en un final trivialmente ganado está perfecto. Lo que cuenta es el resultado.',
        },
        {
          tipo: 'pregunta',
          texto: 'Tenés una pieza de más y el rey rival está expuesto en el centro. ¿Qué plan elegís?',
          opciones: ['Atacar al rey con todo: tengo más piezas para hacerlo', 'Cambiar damas y llevar la partida a un final largo', 'Proteger cada peón antes de hacer nada'],
          correcta: 0,
          explicacion: 'Con un rey expuesto, la pieza de más se convierte en un atacante extra. Los dos planes ganan, pero el ataque suele ser más rápido y deja menos chances de error.',
        },
        {
          tipo: 'jugada',
          texto: 'Tenés una dama de más. No hace falta comer los peones uno por uno: el peón de f6 y tu dama alcanzan para dar mate en 2.',
          fen: '6k1/5p1p/5Pp1/7Q/8/8/5PPP/6K1 w - - 0 1',
          solucion: ['Qh6', 'g5', 'Qg7#'],
          pista: 'Una jugada tranquila que amenaza mate en g7, y el rival no tiene cómo cubrirlo.',
          explicacion: 'El peón de f6 protege g7: la dama entra ahí con mate, haga lo que haga el rival. Con material de más, buscá primero si hay mate antes de "ganar más".',
        },
      ],
    },
    {
      id: 'ventaja-posicional',
      titulo: 'Material igual, posición dominante',
      resumen: 'El principio de las dos debilidades.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Tenés más espacio, mejores piezas y el rival tiene una debilidad, pero el material está igual. ¿Cómo se gana eso?\n\n- **Una debilidad no alcanza**: el rival junta todas sus piezas para defenderla. **Creá una segunda debilidad** en el otro flanco: sus piezas no pueden estar en dos lugares a la vez.\n- **Mejorá todo antes de actuar**: el rey, la peor pieza, las torres. Una posición dominante no se escapa si no hacés nada apurado.\n- **Quitale el contrajuego**: prevení su única ruptura antes de lanzar la tuya.\n- **Cambiá sus buenas piezas, no las tuyas.**',
          fen: '2r3k1/pp3pp1/4p2p/3pP3/3P4/P4N2/1P3PPP/2R3K1 w - - 0 1',
          formas: ['Gc1c8', 'Rd5'],
        },
        {
          tipo: 'pregunta',
          texto: 'El rival defiende con todo su peón débil de d5. ¿Cuál es el plan correcto?',
          opciones: ['Abrir un segundo frente en el otro flanco para estirar su defensa', 'Atacar d5 con más piezas aunque esté bien defendido', 'Ofrecer tablas'],
          correcta: 0,
          explicacion: 'Con una sola debilidad, el defensor aguanta. Con dos, en flancos distintos, alguna termina cayendo.',
        },
        {
          tipo: 'pregunta',
          texto: 'Estás claramente mejor. ¿Cuándo conviene romper con peones y abrir el juego?',
          opciones: ['Cuando todas mis piezas estén en sus mejores casillas', 'Ya mismo, antes de que el rival se reorganice', 'Nunca: hay que esperar que el rival se equivoque'],
          correcta: 0,
          explicacion: 'Una ventaja posicional es estable: no se va en una jugada. Primero mejorá todo; después abrí. Si abrís antes, el rival se libera.',
        },
      ],
    },
    {
      id: 'ventaja-breve',
      titulo: 'La ventaja que dura una jugada',
      resumen: 'Cuando el rival se equivoca, castigalo ya.',
      practica: ['opening', 'short'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Hay ventajas que **duran** (un peón de más, una estructura mejor) y ventajas que **se evaporan**: un rey que todavía no enrocó, una pieza mal ubicada, una amenaza que el rival olvidó. Si no las usás **ahora**, desaparecen.\n\nCuando el rival hace una jugada rara, preguntate siempre: **¿qué dejó de cuidar?** Revisá jaques, capturas y amenazas antes de seguir con tu plan.',
        },
        {
          tipo: 'jugada',
          texto: 'Trampa siberiana. Jugás con negras: las blancas jugaron [h3] para echar al caballo de g4. Castigalo.',
          fen: desde('1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4 9.h3'),
          solucion: ['Nd4'],
          pista: 'Tu dama de c7 apunta a h2.',
          explicacion: 'El caballo ataca la dama blanca y abre la diagonal: si [Nxd4], viene [Qh2#]. Si las blancas salvan la dama, también hay mate en h2. Pierden la dama sí o sí.',
        },
        {
          tipo: 'jugada',
          texto: 'Gambito Englund. Jugás con negras: tu dama ataca la torre de a1, y la única pieza que la cuida es el alfil de c3. Ganá material ya.',
          fen: desde('1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3'),
          solucion: ['Bb4'],
          explicacion: 'El alfil clava el de c3 contra el rey blanco (b4–c3–d2–e1): ya no defiende a1. Las blancas pierden la torre, y si se descuidan, algo más.',
        },
        {
          tipo: 'pregunta',
          texto: 'El rival dejó su rey en el centro una jugada de más y vos estás mejor desarrollado. ¿Qué hacés?',
          opciones: ['Abrir el juego ahora, aunque cueste un peón', 'Enrocar tranquilo primero', 'Cambiar damas'],
          correcta: 0,
          explicacion: 'Esa ventaja dura lo que tarda el rival en enrocar: una o dos jugadas. Si esperás, se va.',
        },
      ],
    },
  ],
};
