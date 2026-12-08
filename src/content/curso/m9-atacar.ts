// Módulo "Atacar al rey": cuándo atacar y cómo, según dónde esté el rey rival.
import type { Modulo } from '../tipos';
import { desde } from '../util';

const GRIEGO = 'r1bq1rk1/pp1n1ppp/2n1p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 1';
const GRIEGO_NO = 'r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQ1RK1 w - - 0 1';
const MOLLER = desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Nc3 Nxe4 8.O-O Nxc3 9.bxc3 Bxc3 10.Ba3 d5');
const YUGOSLAVO = desde('1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O d5');

export const atacar: Modulo = {
  id: 'm9',
  titulo: '8. Atacar al rey',
  descripcion: 'Cuándo se puede atacar, el sacrificio en h7, el rey que no enrocó, los enroques opuestos y los mates con nombre propio.',
  nivel: '1000 → 1800',
  lecciones: [
    {
      id: 'cuando-atacar',
      titulo: 'Cuándo se puede atacar',
      resumen: 'Contar atacantes, mirar el centro y encontrar ganchos.',
      practica: ['kingsideAttack'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un ataque al rey no es una decisión de ánimo: es una **cuenta**. Antes de lanzarte, revisá:\n\n- **Atacantes contra defensores**: ¿cuántas piezas tuyas pueden llegar al rey rival y cuántas tiene él cerca para defenderse? Si ganás por 2 o más, el ataque suele funcionar.\n- **El centro**: un ataque en el flanco funciona mejor con el **centro cerrado o estable**. Si el centro está abierto, el rival contraataca ahí y tu ataque se desarma.\n- **Debilidades**: peones avanzados delante del rey, casillas que ya nadie defiende, un caballo de f6 que se fue.',
          fen: GRIEGO,
          formas: ['Gd3h7', 'Gf3g5', 'Gd1h5', 'Re5f6'],
        },
        {
          tipo: 'pregunta',
          texto: 'Contá: ¿cuántas piezas blancas apuntan al enroque negro (incluido el peón de e5) y cuántas piezas negras lo defienden de cerca (sin contar los peones)?',
          fen: GRIEGO,
          opciones: ['4 atacantes contra 1 defensor', '2 atacantes contra 3 defensores', 'Están parejos'],
          correcta: 0,
          explicacion: 'Alfil de d3, caballo de f3, dama de d1 (que llega a h5) y el peón de e5 (que no deja volver un caballo a f6), contra la torre de f8 y nada más: las piezas negras se fueron al flanco de dama. Ataque a la vista.',
        },
        {
          tipo: 'texto',
          titulo: 'Los ganchos',
          texto:
            'Un **gancho** es un peón rival adelantado delante de su rey (por ejemplo en **h6** o **g6**) contra el que podés **chocar tus peones** para abrir columnas. Si el rival jugó [h6], tu [g4–g5] abre la columna g a la fuerza.\n\nPor eso, cuando defendés, **no muevas los peones de tu enroque sin necesidad**: cada avance es un gancho para el rival.',
          fen: 'r1bq1rk1/pp3pp1/2n2n1p/3p4/3P2P1/2N1BN2/PPQ2P1P/2KR3R w - - 0 1',
          formas: ['Rh6', 'Gg4g5'],
        },
        {
          tipo: 'pregunta',
          texto: 'Estás atacando en el flanco de rey, pero el rival abre el centro con un cambio de peones y sus torres llegan a la columna e, cerca de tu rey sin enrocar. ¿Qué pasa?',
          opciones: ['Mi ataque se vuelve peligroso para mí: hay que atender el centro primero', 'No importa, sigo atacando', 'Tengo que cambiar damas sí o sí'],
          correcta: 0,
          explicacion: 'Regla clásica: **a un ataque en el flanco se responde con un golpe en el centro**. Antes de atacar, asegurate de que el centro no se te va a abrir en contra.',
        },
      ],
    },
    {
      id: 'mismo-flanco',
      titulo: 'Enroques del mismo lado: el sacrificio en h7',
      resumen: 'Atacar con piezas, no con peones. El "regalo griego".',
      practica: ['kingsideAttack', 'sacrifice'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Si los dos reyes enrocaron **del mismo lado**, avanzar tus peones delante del rival también abre tu propio rey. Por eso se ataca **con piezas**: dama, alfiles, caballos y torres elevadas.\n\nEl sacrificio más famoso es el **regalo griego**: [Bxh7+]. Funciona cuando se dan estas condiciones:\n\n- Alfil en **d3** apuntando a h7, caballo que pueda saltar a **g5**, dama que llegue a **h5**.\n- No hay caballo negro en **f6** (el peón de e5 suele echarlo).\n- Ninguna pieza negra controla **g5** (un alfil en e7, por ejemplo, arruina todo).',
          fen: GRIEGO,
          formas: ['Gd3h7', 'Gf3g5', 'Gd1h5'],
        },
        {
          tipo: 'jugada',
          texto: 'Se dan todas las condiciones. Hacé el regalo griego y seguí el ataque.',
          fen: GRIEGO,
          solucion: ['Bxh7+', 'Kxh7', 'Ng5+', 'Kg8', 'Qh5'],
          pista: 'Alfil a h7 con jaque, caballo a g5 con jaque, dama a h5.',
          explicacion: 'Amenazás [Qh7#] y las negras no tienen cómo cubrir h7 sin perder la dama: [Qxg5 Bxg5] y quedaste con material de más y el ataque intacto.',
        },
        {
          tipo: 'pregunta',
          texto: 'Esta posición se parece mucho, pero hay un alfil negro en e7. ¿Funciona [Bxh7+]?',
          fen: GRIEGO_NO,
          formas: ['Re7g5'],
          opciones: ['No: el alfil de e7 controla g5 y el caballo no puede entrar', 'Sí: el regalo griego funciona siempre', 'Sí, pero solo si antes juego h4'],
          correcta: 0,
          explicacion: 'Después de [Bxh7+ Kxh7 Ng5+] el alfil come en g5 y el ataque se terminó: entregaste un alfil por un peón. Antes de sacrificar, revisá las condiciones una por una.',
        },
        {
          tipo: 'jugada',
          texto: '**Mate de Anastasia en 2.** El caballo de e7 ya le quita casillas al rey. Abrí la columna h.',
          fen: '5r1k/4Nppp/8/3R3Q/8/8/5PPP/6K1 w - - 0 1',
          solucion: ['Qxh7+', 'Kxh7', 'Rh5#'],
          explicacion: 'La dama se entrega para sacar el peón de h7; la torre da mate en la columna abierta y el caballo de e7 cubre g6 y g8.',
        },
      ],
    },
    {
      id: 'rey-en-el-centro',
      titulo: 'El rey que no enrocó',
      resumen: 'Abrir el centro y no dejarlo escapar.',
      practica: ['exposedKing'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Un rey en el centro es un blanco enorme, sobre todo si el centro está **abierto**. Las ideas:\n\n- **Abrí columnas centrales** (e y d), aunque cueste un peón.\n- **No lo dejes enrocar**: un alfil que controle f8 (o f1) o una torre en la columna e alcanzan.\n- **Ganá tiempo con jaques y amenazas**: cada jugada que el rival usa para defenderse es una jugada que no usa para enrocar.',
          fen: MOLLER,
          formas: ['Ga3f8', 'Re8'],
        },
        {
          tipo: 'jugada',
          texto: 'Ataque Møller. El alfil de a3 le impide enrocar al rey negro. Encontrá la jugada que mantiene la presión sobre el rey en e8.',
          fen: MOLLER,
          solucion: ['Bb5'],
          pista: 'Clavá el caballo de c6 y preparate para [Re1+].',
          explicacion: 'Después de [Bb5] las negras no tienen tiempo de comer la torre tranquilas: llega [Re1+] y el rey sigue atrapado en el centro. Vale más que la torre de a1.',
        },
        {
          tipo: 'jugada',
          texto: 'Las negras movieron el alfil y dejaron f7 sin cuidar, con el rey en e8. Atacá f7 con la dama.',
          fen: desde('1.e4 e5 2.Nf3 d6 3.d4 Nd7 4.Bc4 Be7 5.dxe5 dxe5'),
          solucion: ['Qd5'],
          explicacion: 'La dama y el alfil apuntan a f7 y amenazan [Qxf7#]. Para defenderse, las negras pierden material. Con el rey en el centro, f7 es el punto más débil.',
        },
        {
          tipo: 'jugada',
          texto: 'Caro-Kann: las negras se olvidaron de que su rey sigue en e8 y la dama blanca está en la columna e. Dá mate.',
          fen: desde('1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 Ngf6'),
          solucion: ['Nd6#'],
          explicacion: 'Un mate ahogado en el centro: el peón de e7 está clavado por la dama y el rey no tiene casillas. Una de las trampas más famosas.',
        },
        {
          tipo: 'pregunta',
          texto: 'Vas adelante en desarrollo y el rey rival está en e8. ¿Qué conviene?',
          opciones: ['Abrir el centro rápido, aunque cueste un peón', 'Cerrar el centro con peones', 'Cambiar damas para jugar tranquilo'],
          correcta: 0,
          explicacion: 'La ventaja en desarrollo es temporal: si no la usás, el rival enroca y se acaba. Abrí líneas mientras su rey está en el medio.',
        },
      ],
    },
    {
      id: 'enroques-opuestos',
      titulo: 'Enroques opuestos: la carrera de peones',
      resumen: 'Cada uno avanza contra el rey del otro. Gana el más rápido.',
      practica: ['kingsideAttack', 'queensideAttack'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Con los reyes **en flancos distintos**, se ataca **con los peones**: avanzarlos no debilita a tu propio rey, que está del otro lado.\n\nEs una **carrera**. Reglas para ganarla:\n\n- **Cada tiempo cuenta**: no gastes jugadas en defender si podés atacar más rápido.\n- **Abrí columnas** contra el rey rival: cambiá peones o sacrificalos para que lleguen tus torres.\n- **Cambiá el defensor clave**: en el Ataque Yugoslavo contra el Dragón, [Bh6] cambia el alfil de g7, que es el que protege al rey negro.',
          fen: YUGOSLAVO,
          formas: ['Gh2h4', 'Gg2g4', 'Ge3h6', 'Ra7a5', 'Rb7b5'],
        },
        {
          tipo: 'pregunta',
          texto: 'Enroques opuestos. El rival ataca tu rey con peones y vos atacás el suyo. ¿Conviene gastar una jugada en defender?',
          opciones: ['Solo si es imprescindible: casi siempre es mejor seguir atacando más rápido', 'Sí, siempre hay que defender primero', 'Conviene cambiar damas y olvidarse del ataque'],
          correcta: 0,
          explicacion: 'En una carrera, la jugada que usás para defender es una jugada menos para tu ataque. Defendé solo si te dan mate o perdés algo decisivo.',
        },
        {
          tipo: 'jugada',
          texto: 'La columna h está abierta y tu torre de h1 respalda a la dama. Terminá la partida.',
          fen: 'r2q1rk1/ppp2p1p/6pQ/8/8/8/PPP5/2KR3R w - - 0 1',
          solucion: ['Qxh7#'],
          explicacion: 'Dama y torre en la misma columna: la batería en la columna h es el final típico de una carrera de enroques opuestos.',
        },
      ],
    },
    {
      id: 'mates-con-nombre',
      titulo: 'Mates con nombre propio en 2 jugadas',
      resumen: 'Ahogado, Anastasia, Boden y más: el golpe final de un ataque.',
      practica: ['smotheredMate', 'anastasiaMate', 'bodenMate', 'arabianMate', 'hookMate'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Muchos ataques terminan con un dibujo de mate conocido. Si los reconocés, los ves venir dos o tres jugadas antes. En esta lección vas a jugar el **sacrificio que lleva** a cada uno.',
        },
        {
          tipo: 'jugada',
          texto: '**Mate ahogado.** Entregá la dama en g8 para que la torre encierre a su propio rey.',
          fen: 'r6k/pp4pp/1q5N/8/2Q5/8/PP3PPP/6K1 w - - 0 1',
          solucion: ['Qg8+', 'Rxg8', 'Nf7#'],
          explicacion: 'La dama en g8 está protegida por el caballo, así que el rey no la puede comer. La torre la come y tapa la última casilla libre: el caballo da mate.',
        },
        {
          tipo: 'jugada',
          texto: '**Mate de Boden.** El enroque largo negro tiene dos casillas débiles en diagonal. Sacrificá para abrirlas.',
          fen: '2kr4/pp1n4/2n5/8/5B2/5Q2/PPP1BPPP/6K1 w - - 0 1',
          solucion: ['Qxc6+', 'bxc6', 'Ba6#'],
          explicacion: 'El alfil de f4 cubre b8 y c7; después de [bxc6], el de e2 entra en a6 con mate. Las piezas negras le tapan el resto al rey.',
        },
      ],
    },
  ],
};
