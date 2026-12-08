// Módulo 3 — Cómo empezar una partida: principios de apertura, errores típicos y trampas.
import type { Modulo } from '../tipos';
import { desde } from '../util';

export const principiosApertura: Modulo = {
  id: 'm3',
  titulo: '3. Cómo empezar una partida',
  descripcion: 'Los principios de la apertura, los errores que más puntos cuestan y las trampas que tenés que conocer (para no caer y para cobrarlas).',
  nivel: '400 → 800',
  lecciones: [
    {
      id: 'tres-reglas',
      titulo: 'Las tres reglas de oro',
      resumen: 'Centro, desarrollo y rey seguro.',
      pasos: [
        {
          tipo: 'texto',
          titulo: '1. Controlá el centro',
          texto:
            'Las cuatro casillas centrales (**e4, d4, e5, d5**) son las más importantes: desde ahí las piezas llegan a todos lados. Las primeras jugadas buscan **ocupar o controlar el centro**, casi siempre con los peones de rey o de dama ([e4] o [d4]).',
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          formas: ['Ge4', 'Gd4', 'Ge5', 'Gd5'],
        },
        {
          tipo: 'texto',
          titulo: '2. Desarrollá las piezas',
          texto:
            '**Desarrollar** es sacar las piezas de su casilla inicial a casillas activas. Orden habitual: **caballos primero** (hacia el centro: f3, c3), **después los alfiles**, y la dama recién más tarde.\n\nCada jugada de apertura debería sacar una pieza nueva. Mover dos veces la misma pieza, o mover peones de los costados, es perder tiempo.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 d6'),
          formas: ['Gf3', 'Gc4', 'Gf6', 'Gc5'],
        },
        {
          tipo: 'texto',
          titulo: '3. Poné el rey a salvo',
          texto:
            'El rey en el centro es un blanco fácil. Lo normal es **enrocar** en las primeras 8–10 jugadas. Después del enroque, **conectá las torres** (que no haya piezas entre ellas) y llevalas a las columnas abiertas o centrales.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 d6 6.O-O O-O'),
          formas: ['Gg1', 'Gg8'],
        },
        { tipo: 'jugada', texto: 'Empezá la partida ocupando el centro.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', solucion: ['e4|d4'], explicacion: 'Peón al centro y además se abren caminos para el alfil y la dama.' },
        { tipo: 'jugada', texto: 'Desarrollá una pieza que además **ataque** el peón de e5.', fen: desde('1.e4 e5'), guiada: true, solucion: ['Nf3'], explicacion: 'Desarrollo con amenaza: el rival tiene que gastar su jugada en defender.' },
        { tipo: 'jugada', texto: 'Sacá el alfil a una casilla activa.', fen: desde('1.e4 e5 2.Nf3 Nc6'), guiada: true, solucion: ['Bc4|Bb5'], explicacion: '[Bc4] apunta a f7, el punto débil de las negras (Italiana). [Bb5] presiona al caballo que defiende e5 (Española).' },
        { tipo: 'jugada', texto: 'Ya tenés caballo y alfil afuera. Poné el rey a salvo.', fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.d3 Nf6'), guiada: true, solucion: ['O-O'], explicacion: 'Enroque a tiempo: rey seguro y torre lista para entrar.' },
        {
          tipo: 'pregunta',
          texto: 'Después de [1.e4 e5], ¿cuál de estas jugadas va **contra** los principios?',
          fen: desde('1.e4 e5'),
          opciones: ['[2.Nf3]', '[2.Qh5]', '[2.Bc4]', '[2.Nc3]'],
          correcta: 1,
          explicacion: 'Sacar la dama tan temprano la expone: el rival la ataca sacando sus piezas y gana tiempo.',
        },
      ],
    },
    {
      id: 'errores-apertura',
      titulo: 'Errores típicos de apertura',
      resumen: 'La dama a pasear, los peones de los costados y las piezas sin desarrollar.',
      pasos: [
        {
          tipo: 'texto',
          titulo: 'Los errores que más cuestan',
          texto:
            '- **Sacar la dama temprano**: el rival la ataca con piezas que se desarrollan, y vos perdés jugadas escapando.\n- **Mover muchos peones**: sobre todo los de los costados (a, b, g, h). No desarrollan nada y debilitan.\n- **Mover la misma pieza varias veces** sin motivo.\n- **No enrocar**: el rey queda en el centro cuando se abren las columnas.\n- **Comer peones "gratis"** que en realidad cuestan tiempo (o la dama).\n\nUn chequeo útil: en la jugada 10, ¿cuántas piezas tenés desarrolladas y cuántas tiene el rival?',
          fen: desde('1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6'),
        },
        {
          tipo: 'jugada',
          texto: 'Las blancas sacaron la dama en la jugada 2. Jugás con negras: castigalo. Primero **defendé e5 desarrollando**.',
          fen: desde('1.e4 e5 2.Qh5'),
          guiada: true, solucion: ['Nc6', 'Bc4', 'g6|Qe7', 'Qf3', 'Nf6'],
          explicacion: 'Cada jugada tuya desarrolló una pieza o echó a la dama; las blancas solo movieron la dama. Ya vas adelante en desarrollo.',
        },
        {
          tipo: 'pregunta',
          texto: 'Mirá esta posición después de 8 jugadas. ¿Quién está mejor y por qué?',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Nc3 Bc5 5.d3 d6 6.O-O O-O 7.Bg5 h6 8.Bh4 a6'),
          opciones: ['Las negras: movieron más peones', 'Están parejos: los dos desarrollaron y enrocaron', 'Las blancas: tienen la dama en d1'],
          correcta: 1,
          explicacion: 'Los dos bandos siguieron los principios: piezas afuera, rey enrocado, peones centrales. Así se llega a un medio juego sano.',
        },
      ],
    },
    {
      id: 'mate-pastor',
      titulo: 'El mate del pastor (y cómo defenderte)',
      resumen: 'La trampa más común en partidas de principiantes.',
      practica: ['attackingF2F7'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'El **mate del pastor** ataca **f7**, la casilla más débil de las negras al principio (solo la defiende el rey). La dama y el alfil apuntan juntos a f7 y, si las negras no lo ven, es mate en la jugada 4:\n\n[1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? 4.Qxf7#]\n\nEn chess.com, por debajo de 800, lo vas a ver muchísimo. Saber defenderlo te regala partidas: la dama blanca queda expuesta.',
          fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7'),
          formas: ['Rf7'],
        },
        { tipo: 'jugada', texto: 'Jugás con blancas y las negras se olvidaron de f7. Dá mate.', fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6'), solucion: ['Qxf7#'], explicacion: 'Dama protegida por el alfil, pegada al rey. Mate.' },
        {
          tipo: 'jugada',
          texto: 'Ahora jugás con negras. La dama y el alfil amenazan [Qxf7#]. Defendete.',
          fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5'),
          solucion: ['g6|Qe7|Qf6'],
          pista: 'Lo mejor es defender **y** atacar a la dama al mismo tiempo.',
          explicacion: '[3...g6] es lo más fuerte: tapa la diagonal… y ataca la dama. ([3...Qe7] también defiende.)',
        },
        {
          tipo: 'jugada',
          texto: 'Las blancas insisten: [4.Qf3] vuelve a amenazar mate en f7. Defendé **desarrollando**.',
          fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5 g6 4.Qf3'),
          guiada: true, solucion: ['Nf6'],
          explicacion: 'El caballo tapa la columna f y sale al juego. La dama blanca no tiene nada más.',
        },
        {
          tipo: 'jugada',
          texto: 'Tercer intento: [5.Qb3] apunta otra vez a f7. Ahora, **contraatacá**.',
          fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6 5.Qb3'),
          solucion: ['Nd4|Qe7'],
          pista: 'Un caballo puede atacar la dama y amenazar c2 a la vez.',
          explicacion: '[5...Nd4!] ataca la dama y amenaza [Nxc2+]. ([5...Qe7] defiende con tranquilidad.) Las blancas movieron la dama 4 veces; vos sacaste piezas.',
        },
      ],
    },
    {
      id: 'trampas',
      titulo: 'Trampas famosas',
      resumen: 'Mate del loco, mate de Légal, trampa de Blackburne y la trampa del elefante.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Conocer las trampas clásicas sirve para dos cosas: **no caer** y **cobrarlas** cuando el rival se equivoca. Pero ojo: no juegues buscando trampas. Jugá bien, y si el rival se mete en una, castigalo.',
        },
        {
          tipo: 'jugada',
          texto: '**Mate del loco** (el mate más rápido posible). Las blancas abrieron su rey con [1.f3] y [2.g4]. Jugás con negras: dá mate.',
          fen: desde('1.f3 e5 2.g4'),
          solucion: ['Qh4#'],
          explicacion: 'Lección: no muevas los peones f y g al principio; abren la diagonal hacia tu rey.',
        },
        {
          tipo: 'jugada',
          texto: '**Mate de Légal.** Tu caballo está clavado contra la dama… o eso cree el rival. Sacrificá la dama.',
          fen: desde('1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6'),
          solucion: ['Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'],
          pista: 'La clavada contra la dama no es una clavada "de verdad": el caballo se puede mover.',
          explicacion: 'Si las negras comen la dama, es mate con las piezas menores. (Si no la comían con [5...dxe5 6.Qxg4], igual ganabas un peón.)',
        },
        {
          tipo: 'jugada',
          texto: '**Trampa de Blackburne.** Jugás con negras. Las blancas comieron en e5 creyendo que ganaban un peón. Castigalas.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxe5'),
          solucion: ['Qg5', 'Nxf7', 'Qxg2', 'Rf1', 'Qxe4+', 'Be2', 'Nf3#'],
          explicacion: 'La dama ataca e5 y g2 a la vez. Las blancas siguieron comiendo y terminaron con mate ahogado. (Contra [4.Nxd4] o [4.O-O] la jugada [3...Nd4] no es buena: es una trampa, no una apertura.)',
        },
        {
          tipo: 'jugada',
          texto: '**Trampa del elefante** (Gambito de Dama). Las blancas comieron en d5 creyendo que tu caballo estaba clavado. Jugás con negras.',
          fen: desde('1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5'),
          guiada: true, solucion: ['Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Bxd2+', 'Kxd2', 'Kxd8'],
          explicacion: 'Si te comen la dama, el jaque de [Bb4+] la recupera y quedás con una pieza de más.',
        },
      ],
    },
    {
      id: 'diez-jugadas',
      titulo: 'Tus primeras 10 jugadas: la lista de control',
      resumen: 'Qué preguntarte en cada jugada de la apertura.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'En cada jugada de la apertura, antes de mover:\n\n- **¿Qué amenaza la última jugada del rival?** (¿ataca algo? ¿apunta a f7/f2?)\n- **¿Puedo desarrollar una pieza nueva?** Mejor si es hacia el centro.\n- **¿Mi rey está seguro?** Si no enroqué, ¿puedo enrocar pronto?\n- **¿Dejo algo sin defender?** Mirá todas tus piezas, no solo la que movés.\n\nY tres reglas prácticas: no saques la dama antes de la jugada 6–8 salvo que gane algo concreto; no comas peones si eso deja tus piezas sin desarrollar; y si no sabés la teoría, **seguí los principios**: casi siempre vas a llegar a una buena posición.',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 8.Nbd2'),
        },
        {
          tipo: 'pregunta',
          texto: 'El rival acaba de jugar [3...Nd4] atacando tu caballo de f3… pero dejó el peón de e5 "gratis". ¿Qué hacés?',
          fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4'),
          opciones: ['Como en e5: es un peón gratis', 'Juego tranquilo: cambio en d4 o enroco', 'Ataco f7 con el caballo'],
          correcta: 1,
          explicacion: '[4.Nxe5?] cae en la trampa de Blackburne ([4...Qg5!]). [4.Nxd4 exd4] o [4.O-O] dejan a las blancas mejor sin riesgos.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Cuándo conviene mover la dama en la apertura?',
          opciones: ['En la jugada 2, para atacar rápido', 'Cuando gana algo concreto, o después de desarrollar las piezas menores', 'Nunca'],
          correcta: 1,
          explicacion: 'La dama no es intocable, pero es fácil de atacar. Primero caballos y alfiles.',
        },
      ],
    },
  ],
};
