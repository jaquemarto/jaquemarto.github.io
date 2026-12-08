// Módulo 4 — Táctica: los motivos tácticos que deciden la mayoría de las partidas.
// Cada lección explica un motivo, trae ejercicios propios y después manda a practicar
// con puzzles reales de Lichess del mismo tema.
import type { Modulo } from '../tipos';
import { desde } from '../util';

export const tactica: Modulo = {
  id: 'm4',
  titulo: '4. Táctica',
  descripcion: 'Horquillas, clavadas, enfiladas, ataques descubiertos, sobrecarga, sacrificios y mates en 2–3. Hasta 1600, la táctica decide 9 de cada 10 partidas.',
  nivel: '600 → 1400',
  lecciones: [
    {
      id: 'contar',
      titulo: 'Piezas colgadas: contar atacantes y defensores',
      resumen: 'La cuenta más importante del ajedrez.',
      practica: ['hangingPiece'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una pieza está **colgada** si la podés comer sin perder nada. Para saberlo, **contá**:\n\n- ¿Cuántas piezas mías **atacan** esa casilla?\n- ¿Cuántas del rival la **defienden**?\n\nSi atacás **más veces** de las que está defendida, en general ganás material (si al cambiar no entregás piezas que valen más). Si está defendida igual o más veces, comer suele ser un error.\n\nAcá el peón de d5 está atacado **dos veces** (las dos torres) y defendido **una** (la torre de d8).',
          fen: '3r2k1/5ppp/8/3p4/8/8/3R1PPP/3R2K1 w - - 0 1',
          formas: ['Gd2d5', 'Rd8d5'],
        },
        {
          tipo: 'jugada',
          texto: 'Ganá el peón de d5. Pensá la secuencia completa de cambios.',
          fen: '3r2k1/5ppp/8/3p4/8/8/3R1PPP/3R2K1 w - - 0 1',
          guiada: true, solucion: ['Rxd5', 'Rxd5', 'Rxd5'],
          explicacion: 'Dos atacantes contra un defensor: después de los cambios, te quedás con un peón de más.',
        },
        {
          tipo: 'pregunta',
          texto: 'El caballo negro de e5 está atacado por tu alfil y tu caballo, y defendido por un peón y la dama. ¿Conviene comerlo?',
          fen: 'r3k2r/ppp2ppp/3p1q2/4n3/8/5NB1/PPP2PPP/R2Q1RK1 w kq - 0 1',
          formas: ['Gf3e5', 'Gg3e5', 'Rd6e5', 'Rf6e5'],
          opciones: ['Sí: lo ataco dos veces', 'No: está defendido dos veces y perdería una pieza', 'Solo si primero enroco'],
          correcta: 1,
          explicacion: 'Dos contra dos: [Nxe5 dxe5] y no ganaste nada; si seguís comiendo, perdés. Antes de capturar, contá siempre.',
        },
        {
          tipo: 'texto',
          titulo: 'El hábito que más puntos te va a dar',
          texto:
            'Antes de **cada** jugada, hacé este control de seguridad:\n\n- ¿Qué piezas mías quedan **sin defensa** después de mover?\n- ¿Qué **ataca** la última jugada del rival?\n- ¿Hay alguna pieza rival **colgada**?\n\nParece lento, pero en pocas semanas se vuelve automático. Entre 400 y 1200 de rating, es lo que más diferencia a un jugador de otro.',
        },
      ],
    },
    {
      id: 'horquilla',
      titulo: 'La horquilla (ataque doble)',
      resumen: 'Atacar dos cosas a la vez: el rival solo puede salvar una.',
      practica: ['fork'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una **horquilla** es una jugada que ataca **dos piezas al mismo tiempo**. El rival solo puede salvar una. Las más peligrosas son las que incluyen un **jaque**: el rival está obligado a salir del jaque y perdés la otra pieza.\n\nCualquier pieza puede hacer horquilla, pero el **caballo** es el rey de las horquillas: ataca en forma de L y nadie lo ve venir.',
          fen: '4k3/2N5/q7/8/8/8/8/4K3 b - - 0 1',
          formas: ['Rc7e8', 'Rc7a6'],
        },
        { tipo: 'jugada', texto: 'Horquilla de caballo: atacá rey y dama a la vez.', fen: '4k3/8/q7/1N6/8/8/8/4K3 w - - 0 1', solucion: ['Nc7+'], explicacion: 'Jaque y ataque a la dama. El rey sale y te comés la dama.' },
        { tipo: 'jugada', texto: 'Horquilla de **peón**: el peón vale 1, los caballos 3 cada uno.', fen: '4k3/pp4pp/2n1n3/8/3P4/8/PPN2BPP/4K3 w - - 0 1', solucion: ['d5'], explicacion: 'Un peón atacando dos piezas es letal: ganás una pieza seguro.' },
        { tipo: 'jugada', texto: 'Horquilla de **dama**: buscá un jaque que además ataque la torre.', fen: 'r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1', solucion: ['Qd5+', 'Kh8|Kf8', 'Qxa8+'], explicacion: 'La dama da jaque por la diagonal y al mismo tiempo apunta a a8.' },
        {
          tipo: 'jugada',
          texto: 'En la apertura Italiana, las negras pueden "entregar" su caballo y recuperarlo con una horquilla de peón. Jugás con negras.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Nc3'),
          guiada: true, solucion: ['Nxe4', 'Nxe4', 'd5'],
          pista: 'Comé en e4; si te devuelven el caballo, un peón ataca dos piezas.',
          explicacion: 'El peón de d5 ataca al alfil de c4 y al caballo de e4: recuperás la pieza y te quedás con un buen centro.',
        },
      ],
    },
    {
      id: 'clavada',
      titulo: 'La clavada',
      resumen: 'Una pieza que no se puede mover porque detrás hay algo más valioso.',
      practica: ['pin'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una pieza está **clavada** cuando no puede moverse porque dejaría expuesta una pieza más valiosa detrás.\n\n- **Clavada absoluta**: detrás está el **rey**. La pieza clavada *no puede* moverse (sería ilegal).\n- **Clavada relativa**: detrás hay otra pieza valiosa (la dama, una torre). Moverse es legal, pero pierde material.\n\nSolo torres, alfiles y damas pueden clavar. Una pieza clavada es una pieza **paralizada**: atacala otra vez.',
          fen: '4k3/8/3p4/4n3/8/8/5P2/4R1K1 w - - 0 1',
          formas: ['Re1e8', 'Re5'],
        },
        { tipo: 'jugada', texto: 'El caballo de e5 está clavado contra el rey. Atacalo con algo que valga menos.', fen: '4k3/8/3p4/4n3/8/8/5P2/4R1K1 w - - 0 1', solucion: ['f4'], explicacion: 'El caballo no puede escapar. Un peón que ataca una pieza clavada gana la pieza.' },
        { tipo: 'jugada', texto: 'Clavá la dama negra contra su rey.', fen: '4k3/8/4q3/8/8/8/5K2/R7 w - - 0 1', solucion: ['Re1'], explicacion: 'La dama solo puede comer la torre, pero tu rey la recaptura: ganás dama por torre.' },
        {
          tipo: 'texto',
          titulo: 'Clavadas en la apertura',
          texto:
            'Las clavadas más comunes de la apertura: un alfil en **b5** o **g5** (o b4/g4 para las negras) clavando un caballo contra el rey o la dama. Por eso a veces se juega [h6] o [a6] para preguntarle al alfil qué quiere hacer.\n\nPero ojo con las clavadas *relativas*: en el mate de Légal, el caballo "clavado" contra la dama igual se mueve… y da mate.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bb5 d6 4.d4 Bg4'),
          formas: ['Rb5c6', 'Rg4f3'],
        },
      ],
    },
    {
      id: 'enfilada',
      titulo: 'La enfilada (o pincho)',
      resumen: 'Atacás la pieza valiosa; cuando se corre, comés la de atrás.',
      practica: ['skewer'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'La **enfilada** es una clavada al revés: la pieza **más valiosa está adelante**. Cuando se corre (y si es el rey, tiene que correrse), comés la que estaba detrás.\n\nAparece mucho en los finales: un jaque de torre o de alfil "atraviesa" al rey y llega a una torre o a la dama.',
          fen: 'r7/8/8/8/k7/8/8/1R3K2 w - - 0 1',
          formas: ['Gb1a1', 'Ra4', 'Ra8'],
        },
        { tipo: 'jugada', texto: 'Enfilada de torre: el rey y la torre negra están en la misma columna.', fen: 'r7/8/8/8/k7/8/8/1R3K2 w - - 0 1', solucion: ['Ra1+', 'Kb3|Kb4|Kb5', 'Rxa8'], explicacion: 'El rey tiene que salir de la columna a, y la torre de a8 queda a tiro.' },
        { tipo: 'jugada', texto: 'Enfilada de alfil: rey y dama en la misma diagonal larga.', fen: 'q7/8/2k5/8/8/8/2B5/6K1 w - - 0 1', solucion: ['Be4+', 'Kb6|Kc5|Kc7|Kd6|Kd7|Kb5', 'Bxa8'], explicacion: 'El jaque en e4 obliga al rey a salir de la diagonal: la dama queda sola.' },
      ],
    },
    {
      id: 'descubierto',
      titulo: 'Ataque descubierto y jaque doble',
      resumen: 'Movés una pieza y destapás el ataque de otra.',
      practica: ['discoveredAttack', 'doubleCheck'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'En un **ataque descubierto**, una pieza se mueve y **destapa** el ataque de otra que estaba detrás. Es devastador porque son **dos amenazas** a la vez: la de la pieza que se movió y la que quedó destapada.\n\nSi la pieza destapada da jaque, es un **jaque descubierto**. Y si la pieza que se mueve también da jaque, es un **jaque doble**: la única defensa es mover el rey.',
          fen: '3q2k1/5ppp/8/8/8/3B4/5PPP/3R2K1 w - - 0 1',
          formas: ['Bd3h7', 'Rd1d8'],
        },
        {
          tipo: 'jugada',
          texto: 'Tu alfil tapa la columna d. Movelo **con jaque** y destapá el ataque de la torre a la dama.',
          fen: '3q2k1/5ppp/8/8/8/3B4/5PPP/3R2K1 w - - 0 1',
          solucion: ['Bxh7+', 'Kxh7|Kh8|Kf8', 'Rxd8'],
          explicacion: 'El jaque obliga a las negras a ocuparse del rey, y la dama de d8 cae.',
        },
        {
          tipo: 'jugada',
          texto: '**Jaque doble**: el caballo y la torre dan jaque juntos. El rey no puede escapar.',
          fen: '3qkb2/3p1p2/8/8/4N3/8/8/4R1K1 w - - 0 1',
          solucion: ['#'],
          explicacion: 'Contra un jaque doble no se puede tapar ni comer: solo mover el rey. Y acá no tiene adónde.',
        },
        {
          tipo: 'jugada',
          texto: 'Una trampa real de la **Defensa Petrov**: las negras copiaron la jugada de más. Ganá la dama con un jaque descubierto.',
          fen: desde('1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2 Nf6'),
          solucion: ['Nc6+', 'Be7|Qe7', 'Nxd8|Nxe7'],
          pista: 'Tu dama de e2 apunta al rey negro. ¿Qué pasa si el caballo se mueve con amenaza?',
          explicacion: 'El caballo destapa el jaque de la dama y al mismo tiempo ataca a la dama negra. (Por eso en la Petrov, después de [3.Nxe5], se juega [3...d6].)',
        },
      ],
    },
    {
      id: 'sobrecarga',
      titulo: 'Sobrecarga y eliminar al defensor',
      resumen: 'Si una pieza defiende dos cosas, no defiende ninguna.',
      practica: ['capturingDefender', 'deflection'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una pieza **sobrecargada** tiene dos tareas a la vez (por ejemplo, defender una pieza y vigilar la primera fila). Si la obligás a cumplir una, abandona la otra.\n\n**Eliminar al defensor**: si algo está defendido por una sola pieza, **cambiá o comé esa pieza** y lo que defendía queda colgado.\n\nAcá la dama negra es la única que defiende la torre de e8 *y* la primera fila.',
          fen: '4r1k1/3q1ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
          formas: ['Re8', 'Rd7e8'],
        },
        { tipo: 'jugada', texto: 'Aprovechá que la dama negra está sobrecargada. Mate en 2.', fen: '4r1k1/3q1ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1', solucion: ['Qxe8+', 'Qxe8', 'Rxe8#'], explicacion: 'Atacabas e8 dos veces y la defendían una. Después del cambio, mate del pasillo.' },
        {
          tipo: 'texto',
          titulo: 'La partida de la Ópera (Morphy, París 1858)',
          texto:
            'Paul Morphy jugó esta partida en un palco de la Ópera de París. Es la mejor clase de desarrollo, clavadas y eliminación de defensores que existe.\n\n[1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8]\n\nMirá: las blancas tienen **todas** sus piezas en juego; las negras, con el rey en el centro y piezas clavadas. Ahora viene el final.',
          fen: desde('1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8'),
        },
        {
          tipo: 'jugada',
          texto: 'Jugá como Morphy. El caballo de d7 está clavado y defendido dos veces. Eliminá a sus defensores (mate en 5).',
          fen: desde('1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8'),
          solucion: ['Rxd7', 'Rxd7', 'Rd1', 'Qe6', 'Bxd7+', 'Nxd7', 'Qb8+', 'Nxb8', 'Rd8#'],
          pista: 'Empezá cambiando la torre por el caballo de d7.',
          explicacion: 'Entregó torre, alfil y dama para dar mate con la última pieza. Cada sacrificio eliminó a un defensor.',
        },
      ],
    },
    {
      id: 'atraccion',
      titulo: 'Atracción y sacrificios de mate',
      resumen: 'Obligar al rey a ir a una casilla mala.',
      practica: ['attraction', 'sacrifice'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'La **atracción** es un sacrificio que obliga a una pieza rival (casi siempre el rey) a ir a una casilla donde le pasa algo malo: un jaque doble, una horquilla o un mate.\n\nRéti contra Tartakower (Viena, 1910) es el ejemplo más famoso: la dama blanca se entrega para atraer al rey a d8.',
          fen: desde('1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O Nxe4'),
        },
        {
          tipo: 'jugada',
          texto: 'Jugá como Réti: sacrificá la dama para atraer al rey y dá mate en 3.',
          fen: desde('1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O Nxe4'),
          solucion: ['Qd8+', 'Kxd8', 'Bg5+', 'Kc7|Ke8', 'Bd8#|Rd8#'],
          pista: 'Después de comer la dama, el rey queda en la columna d, frente a tu torre…',
          explicacion: '[10.Bg5+] es jaque doble (alfil y torre). Si [10...Kc7 11.Bd8#]; si [10...Ke8 11.Rd8#].',
        },
        {
          tipo: 'jugada',
          texto: '**Mate de Anastasia con sacrificio**: entregá la dama para atraer al rey a h7.',
          fen: 'r4r1k/4Nppp/8/7Q/8/3R4/5PPP/6K1 w - - 0 1',
          solucion: ['Qxh7+', 'Kxh7', 'Rh3#'],
          explicacion: 'El caballo de e7 tapa g8 y g6. Con el rey en h7, la torre lo mata por la columna h.',
        },
        {
          tipo: 'jugada',
          texto: '**El legado de Philidor** (mate ahogado). Jaque doble, sacrificio de dama y mate de caballo. Mate en 3.',
          fen: '5rk1/5Npp/8/3Q4/8/8/5PPP/6K1 w - - 0 1',
          solucion: ['Nh6+', 'Kh8', 'Qg8+', 'Rxg8', 'Nf7#'],
          pista: 'Primero un jaque doble de caballo y dama.',
          explicacion: 'La dama se entrega en g8 para que la torre tape la última casilla del rey. Después, mate de la coz.',
        },
      ],
    },
    {
      id: 'mates-dos',
      titulo: 'Mates en 2 y 3: calcular jugadas forzadas',
      resumen: 'Jaques, capturas y amenazas: el orden de búsqueda.',
      practica: ['mateIn2', 'mateIn3'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Para encontrar un mate (o cualquier táctica), revisá las jugadas **en este orden**:\n\n- **Jaques**: todos, incluso los que parecen absurdos (sacrificios).\n- **Capturas**: todas.\n- **Amenazas**: jugadas que atacan algo o amenazan mate.\n\nLas jugadas **forzadas** (jaques) son las más fáciles de calcular porque el rival tiene pocas respuestas. Por eso se miran primero.',
        },
        {
          tipo: 'jugada',
          texto: 'Mate en 2. Una pieza corta la fila 7, la otra da mate en la 8.',
          fen: '6k1/8/8/8/8/8/R7/1Q4K1 w - - 0 1',
          solucion: ['Ra7|Qb7', 'Kh8', '#'],
          pista: 'No hace falta dar jaque en la primera jugada.',
          explicacion: 'La escalera de nuevo: la primera jugada encierra al rey en la fila 8 y la segunda es mate.',
        },
        {
          tipo: 'jugada',
          texto: 'Mate en 2 en la última fila. Contá quién ataca y quién defiende e8.',
          fen: '4r1k1/3q1ppp/8/8/8/8/1Q2RPPP/4R1K1 w - - 0 1',
          solucion: ['Rxe8+', 'Qxe8', 'Rxe8#'],
          explicacion: 'Dos atacantes (tus torres) contra dos defensores (torre y dama)… pero el último en comer sos vos, y en e8 es mate.',
        },
      ],
    },
    {
      id: 'avanzados',
      titulo: 'Motivos avanzados: intermedia, rayos X, despeje, zugzwang',
      resumen: 'Para cuando ya domines los básicos.',
      practica: ['intermezzo', 'xRayAttack', 'clearance', 'zugzwang', 'quietMove'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            '- **Jugada intermedia** (*zwischenzug*): en vez de recapturar "en automático", primero hacés una jugada más fuerte (un jaque, una amenaza mayor) y recapturás después.\n- **Rayos X**: una pieza ataca o defiende *a través* de otra. Dos torres en la misma columna se defienden "a través" de la de adelante.\n- **Despeje**: movés (o sacrificás) una pieza para liberar una casilla o una línea para otra pieza.\n- **Interferencia**: metés una pieza entre dos piezas rivales que se defendían.\n- **Zugzwang**: el rival tiene que mover y cualquier jugada lo empeora. Clave en los finales.\n- **Jugada tranquila**: la jugada ganadora no es jaque ni captura. Las más difíciles de ver.\n\nNo hace falta memorizarlos: hacé puzzles de cada tema y el ojo se entrena solo.',
        },
        {
          tipo: 'pregunta',
          texto: 'El rival te come una pieza. Antes de recapturar automáticamente, ¿qué conviene revisar?',
          opciones: ['Nada: siempre hay que recapturar', 'Si hay un jaque o una amenaza más fuerte primero (jugada intermedia)', 'Si puedo enrocar'],
          correcta: 1,
          explicacion: 'Muchas veces la pieza "colgada" la podés comer igual en la jugada siguiente, y primero ganás algo más.',
        },
      ],
    },
  ],
};
