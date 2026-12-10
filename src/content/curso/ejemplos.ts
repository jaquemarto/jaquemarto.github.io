// Ejemplos en tablero (e ilustraciones) para los pasos teóricos del curso.
//
// Clave: "<id de la lección>#<número de paso>" (el número cuenta desde 0, con los pasos de
// extras.ts incluidos). Si el paso no tenía tablero, el primer ejemplo ocupa su lugar; si ya
// tenía su posición, los ejemplos aparecen después como "más ejemplos".
// El validador (tools/validar.mjs) revisa que cada clave apunte a un paso de texto o pregunta
// y que cada posición sea legal.
import type { Apoyo } from '../tipos';
import { desde } from '../util';

// Posiciones que se usan en más de un paso.
const PERPETUO = {
  fen: '8/6pk/8/8/8/8/1rr2PPP/3Q2K1 w - - 0 1',
  texto: 'Las negras tienen dos torres de más, pero [Qh5+ Kg8 Qe8+ Kh7 Qh5+]… las blancas dan jaque **para siempre**: tablas por jaque perpetuo.',
  formas: ['Gd1h5', 'Gh5e8'],
};
const PIEZA_DE_MAS = {
  fen: '3r2k1/5ppp/8/8/8/5N2/5PPP/3R2K1 w - - 0 1',
  texto: 'Las blancas tienen un caballo de más. [Rxd8+] cambia las torres: queda un final con una pieza de más, fácil de ganar.',
  formas: ['Gd1d8'],
};
const CABALLO_D5 = '2r2rk1/pp3ppp/3p4/3Np3/4P3/8/PPP2PPP/3R1RK1 w - - 0 1';
const ENROQUES_OPUESTOS = '2r2rk1/pp2ppbp/3p1np1/q7/3NP1PP/2N1B3/PPPQ4/2KR3R w - - 0 1';
const ESPERANZA = {
  fen: desde('1.e4 e5 2.Qh5 Nc6 3.Bc4 g6'),
  texto: 'Ajedrez de esperanza: el mate pastor solo funciona si el rival no lo ve. Después de [g6], la dama quedó expuesta y las blancas perdieron tiempo.',
  formas: ['Rh5', 'Gg6h5'],
};

export const APOYOS: Record<string, Apoyo> = {
  // ---------------- 1. Fundamentos ----------------
  'tablero#10': {
    ejemplos: [{ fen: desde(''), texto: 'Así empieza toda partida: **mueven las blancas**, por ejemplo [e4].', formas: ['Ge2e4'] }],
  },
  'torre#5': {
    ejemplos: [
      { fen: '4k3/8/8/8/8/P7/8/R3K3 w - - 0 1', texto: 'La torre puede ir a a2, pero el peón de a3 le **cierra el paso**: no lo puede saltar.', formas: ['Ga1a2', 'Ra3'] },
      { fen: '4k3/8/p7/8/8/8/8/R3K3 w - - 0 1', texto: 'Puede **comer** el peón de a6, pero no seguir de largo hasta a7 ni a8.', formas: ['Ga1a6', 'Ra7', 'Ra8'] },
    ],
  },
  'dama#3': { ilustracion: 'valores' },
  'valor-piezas#0': { ilustracion: 'valores' },
  'valor-piezas#1': { ilustracion: 'valores' },
  'jaque#4': {
    ejemplos: [
      {
        fen: '4r1k1/8/8/8/8/8/3Q4/4K3 w - - 0 1',
        texto: 'La torre de e8 da jaque. Las blancas **tienen** que salir: mover el rey ([Kf1]), tapar ([Qe2]) o comer la pieza que da jaque. Cualquier otra jugada es ilegal.',
        formas: ['Re8e1', 'Ge1f1', 'Bd2e2'],
      },
    ],
  },
  'especiales#3': {
    ejemplos: [
      {
        fen: 'r3k2r/pppq1ppp/8/8/1b6/8/PPP2PPP/R3K2R w KQkq - 0 1',
        texto: 'El alfil de b4 da jaque. Las blancas todavía tienen derecho a enrocar, pero **ahora no**: primero hay que salir del jaque (por ejemplo, [c3]).',
        formas: ['Rb4e1'],
      },
    ],
  },
  'tablas#2': {
    ejemplos: [{ fen: 'R2k4/8/3K4/8/8/8/8/8 b - - 0 1', texto: 'Rey y torre sí alcanzan: así termina, con el rey negro contra el borde y la torre dando jaque.', formas: ['Ra8d8'] }],
  },
  'tablas#3': { ejemplos: [PERPETUO] },
  'notacion#2': {
    ejemplos: [
      { fen: '8/3k4/8/4p3/8/5N2/8/4K3 w - - 0 1', texto: '[Nxe5+]: el caballo de f3 **come** (x) el peón de e5 y desde ahí da **jaque** (+) al rey de d7.', formas: ['Gf3e5', 'Rd7'] },
    ],
  },
  'notacion#3': {
    ejemplos: [{ fen: '4k3/8/8/8/8/8/PPP5/R3K3 w Q - 0 1', texto: '[O-O-O]: el rey va a c1 y la torre a d1. Tres ceros, porque la torre cruza tres casillas.', formas: ['Ge1c1', 'Ga1d1'] }],
  },

  // ---------------- 2. Mates ----------------
  'patrones-mate#0': {
    ejemplos: [
      { fen: '3R2k1/5ppp/8/8/8/8/8/6K1 b - - 0 1', texto: '**Mate del pasillo**: el rey está encerrado por sus propios peones y la torre lo ataca por la fila de atrás.', formas: ['Rd8g8'] },
      { fen: '6k1/6Q1/6K1/8/8/8/8/8 b - - 0 1', texto: '**El beso**: la dama, pegada al rey rival, protegida por su propio rey.', formas: ['Gg6g7'] },
      { fen: '6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1', texto: '**Mate de la coz**: el rey está rodeado por sus propias piezas y el caballo, que salta, le da jaque.', formas: ['Rf7h8'] },
    ],
  },

  // ---------------- 3. Apertura ----------------
  'trampas#0': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5'), texto: 'Dama y alfil apuntan a f7, que solo defiende el rey. Para **no caer**: [g6] o [Qe7]. Si las negras juegan [Nf6??], viene mate.', formas: ['Rh5f7', 'Rc4f7'] },
      { fen: desde('1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7#'), texto: 'El mate pastor: [Qxf7#]. La trampa más famosa, y la más fácil de evitar.' },
    ],
  },
  'diez-jugadas#2': {
    ejemplos: [
      { fen: desde('1.e4 d5 2.exd5 Qxd5 3.Nc3'), texto: 'Después de [Qxd5], [Nc3] desarrolla **atacando la dama**: las blancas ganan un tiempo y la dama tiene que volver a moverse.', formas: ['Gb1c3', 'Rd5'] },
    ],
  },

  // ---------------- 4. Táctica ----------------
  'contar#3': {
    ejemplos: [
      { fen: desde('1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 Bd6'), texto: '¿Qué **ataca** la última jugada del rival? [Bd6] apunta al alfil de f4. Está defendido por el peón de e3, pero hay que **verlo** antes de seguir.', formas: ['Rd6f4'] },
      { fen: desde('1.e4 e5 2.Bc4 Nf6 3.d3 c6 4.Nf3 d5'), texto: '[d5] ataca el alfil de c4: si no lo mirás, lo perdés.', formas: ['Rd5c4'] },
    ],
  },
  'mates-dos#0': {
    ejemplos: [
      { fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', texto: 'Primero los **jaques**: [Rd8+] es mate del pasillo.', formas: ['Gd1d8'] },
      { fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', texto: 'Entre los jaques aparece [Nc7+]: ataca al rey y a la torre a la vez.', formas: ['Gb5c7', 'Rc7a8', 'Rc7e8'] },
    ],
  },
  'avanzados#0': {
    ejemplos: [
      { fen: '3r2k1/3r1ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1', texto: '**Rayos X**: la torre de d1 apoya a la de d2 *a través* de ella. Si se cambian en d7, la de d1 sigue controlando la columna.', formas: ['Gd2d7', 'Bd1d2'] },
      { fen: '8/8/8/2Kp4/3Pk3/8/8/8 w - - 0 1', texto: '**Zugzwang**: juegan blancas y cualquier jugada del rey deja de defender d4. Si movieran las negras, perderían d5.', formas: ['Rd4', 'Rd5'] },
    ],
  },
  'avanzados#1': {
    ejemplos: [
      {
        fen: '3r2k1/5pp1/7p/8/8/2b5/1P3PPP/3R2K1 w - - 0 1',
        texto: 'Las negras comieron el caballo de c3. Antes de recapturar en automático: [Rxd8+]! gana la torre con jaque, y **después** [bxc3].',
        formas: ['Gd1d8', 'Bb2c3'],
      },
    ],
  },
  'amenazas-rival#0': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.Ng5'), orientacion: 'black', texto: '**¿Qué cambió?** El caballo se acercó a [Ng5] y, junto con el alfil, apunta a f7. Hay que defenderlo.', formas: ['Rg5f7', 'Rc4f7'] },
      {
        fen: desde('1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5'),
        orientacion: 'black',
        texto: '**¿Qué destapó?** Las blancas "regalan" la dama con [Nxe5]. Si [Bxd1?], viene [Bxf7+ Ke7 Nd5#]. Mirá la amenaza antes de comer.',
        formas: ['Rc4f7', 'Rc3d5', 'Re5f7'],
      },
    ],
  },
  'piezas-atrapadas#0': {
    ejemplos: [
      { fen: 'r3k3/B1p5/1p6/8/8/8/8/4K3 w - - 0 1', texto: 'El alfil comió en a7 y después de [b6] quedó **encerrado**: la torre de a8 lo ataca y no tiene salida.', formas: ['Ra7', 'Ra8a7'] },
      { fen: '6k1/p1p5/3p4/1p6/N7/2P5/1P6/6K1 w - - 0 1', texto: 'Un **caballo en el borde** tiene pocas salidas: el peón de b5 lo ataca y sus cuatro casillas están ocupadas o controladas.', formas: ['Ra4', 'Rb6', 'Rc5'] },
    ],
  },

  // ---------------- 5. Finales ----------------
  'principios-finales#1': { ejemplos: [PIEZA_DE_MAS] },
  'principios-finales#2': {
    ejemplos: [
      { fen: '6k1/r4ppp/P7/8/8/8/5PPP/R5K1 w - - 0 1', texto: 'La torre blanca va **detrás** de su peón: cuanto más avanza el peón, más activa queda. La negra, delante, está pasiva.', formas: ['Ga1a6'] },
    ],
  },
  'material-insuficiente#0': {
    ejemplos: [
      { fen: '8/8/4k3/8/8/2B5/8/4K3 w - - 0 1', texto: '**Rey y alfil** contra rey: no existe ninguna posición de mate. Tablas.' },
      { fen: '8/8/4k3/8/8/2N5/8/4K3 w - - 0 1', texto: '**Rey y caballo** contra rey: tampoco. Tablas.' },
    ],
  },
  'material-insuficiente#1': {
    ejemplos: [{ fen: 'k7/8/1NK5/8/8/8/8/8 b - - 0 1', texto: 'Aun con el rey en la esquina, el caballo da jaque pero el rey siempre tiene una casilla: [Kb8]. El mate no existe.', formas: ['Rb6a8', 'Ga8b8'] }],
  },
  'material-insuficiente#2': {
    ejemplos: [{ fen: '8/8/3k4/2P5/8/1n6/8/2B1K3 w - - 0 1', texto: 'Si el caballo se come tu último peón, queda alfil contra caballo: tablas. Ese peón es lo que gana la partida.', formas: ['Rb3c5'] }],
  },

  // ---------------- 6. Estrategia ----------------
  'estructuras#0': {
    ejemplos: [
      { fen: '6k1/pp3ppp/4p3/8/3P4/8/PP3PPP/6K1 w - - 0 1', texto: '**Peón aislado** en d4: no hay peones blancos en las columnas c ni e que lo defiendan.', formas: ['Rd4'] },
      { fen: '6k1/pp3ppp/8/8/8/2P5/P1P2PPP/6K1 w - - 0 1', texto: '**Peones doblados** en c2 y c3: dos peones en la misma columna, y falta el de b.', formas: ['Rc2', 'Rc3'] },
      { fen: '6k1/pp3ppp/3p4/4p3/4P3/8/PPP2PPP/6K1 w - - 0 1', texto: '**Peón retrasado** en d6: su vecino ya avanzó a e5 y d6 no puede avanzar sin perderse. Delante queda un agujero en d5.', formas: ['Rd6', 'Bd5'] },
      { fen: '6k1/5ppp/8/1P6/8/8/5PPP/6K1 w - - 0 1', texto: '**Peón pasado** en b5: ningún peón negro lo puede frenar. Camino libre a b8.', formas: ['Gb5b8'] },
      { fen: '6k1/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/6K1 w - - 0 1', texto: '**Cadena** blanca d4–e5: la base es d4, y ahí es donde se ataca.', formas: ['Rd4', 'Bd4e5'] },
    ],
  },
  'estructuras#3': {
    ejemplos: [{ fen: desde('1.e4 e6 2.d4 d5 3.e5 c5'), texto: 'Francesa: la cadena blanca es d4–e5. Las negras atacan **la base** con [c5]: si cae d4, e5 queda sin apoyo.', formas: ['Gc5d4', 'Rd4'] }],
  },
  'columnas#1': {
    ejemplos: [
      { fen: 'r4rk1/pp3ppp/2n1bn2/8/8/2N1BN2/PP3PPP/R4RK1 w - - 0 1', texto: 'Las columnas d y e están abiertas: las torres van ahí ([Rad1], [Rfe1]).', formas: ['Ga1d1', 'Gf1e1'] },
    ],
  },
  'casillas-debiles#1': {
    ejemplos: [
      {
        fen: CABALLO_D5,
        texto: 'Caballo en **d5**: ningún peón negro lo puede echar (no hay peón en c y el de e ya pasó) y el peón de e4 lo sostiene. Desde ahí ataca c7, e7, f6 y b6.',
        formas: ['Gd5', 'Gd5c7', 'Gd5e7', 'Gd5f6', 'Gd5b6'],
      },
      {
        fen: '2r2rk1/pp4pp/4p3/3pNp2/3P1P2/4P3/PP4PP/2R2RK1 w - - 0 1',
        texto: 'Caballo en **e5**: los peones negros de d y f ya avanzaron, así que nadie lo puede echar, y d4 y f4 lo sostienen.',
        formas: ['Ge5', 'Gd4e5', 'Gf4e5'],
      },
      {
        fen: '2r2rk1/pp3p1p/3p4/4pN2/4P3/8/PPP2PPP/3R1RK1 w - - 0 1',
        texto: 'Caballo en **f5**, cerca del rey: sin peón negro en la columna g que lo eche, apunta a g7, h6, d6 y e7.',
        formas: ['Gf5', 'Gf5g7', 'Gf5d6', 'Gf5h6'],
      },
    ],
  },
  'ataque-rey#1': {
    ejemplos: [
      { fen: ENROQUES_OPUESTOS, texto: 'Blancas enrocaron largo y negras corto: las blancas tiran los peones de g y h contra el rey negro. Su propio rey, en c1, no se debilita.', formas: ['Gh4h5', 'Gg4g5'] },
    ],
  },
  'cambios#0': {
    ejemplos: [
      PIEZA_DE_MAS,
      { fen: '2r2rk1/pp3ppp/3p4/4p3/3nP3/3BB3/PPP2PPP/2R2RK1 w - - 0 1', texto: 'El caballo de d4 es la mejor pieza negra. [Bxd4] lo cambia: das un alfil común por su pieza más fuerte.', formas: ['Ge3d4'] },
    ],
  },
  'cambios#1': {
    ejemplos: [
      {
        fen: '5rk1/pp3pp1/4p2p/3q3Q/8/3B4/PP3PPP/6K1 w - - 0 1',
        texto: 'Las blancas atacan (dama y alfil apuntan a h7) y las negras ofrecen cambiar damas en d5. Si aceptás con [Qxd5], el ataque se termina: mejor mover la dama y seguir.',
        formas: ['Rd5h5', 'Gd3h7'],
      },
    ],
  },

  // ---------------- 7. Peones y piezas ----------------
  'doblados-islas#1': {
    ejemplos: [
      {
        fen: '6k1/8/8/8/3P4/6P1/PP3PP1/6K1 w - - 0 1',
        texto: 'De a a h: **a–b** es una isla; en c no hay peón (corte); **d** es otra; e está vacía (corte); **f–g** es la tercera (los dos de g cuentan juntos). Total: 3 islas.',
        formas: ['Ba2', 'Bb2', 'Yd4', 'Gf2', 'Gg2', 'Gg3'],
      },
    ],
  },
  'rupturas-medio-juego#0': {
    ejemplos: [
      { fen: desde('1.e4 e6 2.d4 d5 3.e5 c5'), texto: 'Francesa: las negras rompen con [c5] contra la base de la cadena blanca.', formas: ['Gc5d4'] },
      {
        fen: desde('1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.Nd3 f5'),
        orientacion: 'black',
        texto: 'India de rey: con el centro trabado, las negras rompen con [f5] en el flanco donde van a atacar.',
        formas: ['Gf5e4'],
      },
    ],
  },
  'caballos#4': {
    ejemplos: [{ fen: '6k1/pp3ppp/4b3/8/8/N7/PP3PPP/6K1 w - - 0 1', texto: 'El caballo de a3 controla muy poco. Llevalo al centro: [Nc2] y después [Nd4].', formas: ['Ga3c2', 'Gc2d4'] }],
  },
  'alfiles-a-fondo#4': {
    ejemplos: [
      { fen: '2r3k1/pp1n1ppp/4b3/8/8/4BB2/PP3PPP/2R3K1 w - - 0 1', texto: 'Posición abierta: los dos alfiles barren el tablero de punta a punta, apuntando a b7 y a7.', formas: ['Gf3b7', 'Ge3a7'] },
    ],
  },
  'baterias#3': {
    ejemplos: [{ fen: '5rk1/pp3ppp/8/8/8/8/PPQ2PPP/1B4K1 w - - 0 1', texto: 'Dama **adelante**, alfil **atrás**: [Qxh7#]. La dama entra y el alfil la protege.', formas: ['Gc2h7', 'Bb1c2'] }],
  },

  // ---------------- 8. Atacar ----------------
  'cuando-atacar#3': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5'), orientacion: 'black', texto: 'Las blancas atacan f7 en el flanco con [Ng5]; las negras contestan con un golpe en el centro: [d5].', formas: ['Gd5e4', 'Rg5f7'] },
    ],
  },
  'rey-en-el-centro#4': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2'), texto: 'Gambito danés: las blancas dieron dos peones a cambio de dos alfiles que apuntan al rey negro, que sigue en e8.', formas: ['Gc4f7', 'Gb2g7'] },
    ],
  },
  'enroques-opuestos#1': {
    ejemplos: [
      { fen: ENROQUES_OPUESTOS, texto: 'Carrera: las blancas atacan con [h5] y las negras con [b5]. Cada jugada de defensa es una jugada menos de ataque.', formas: ['Gh4h5', 'Gb7b5'] },
    ],
  },
  'mates-con-nombre#0': {
    ejemplos: [
      { fen: '5r2/4Nppk/8/8/8/8/8/6KR b - - 0 1', texto: '**Mate de Anastasia**: el caballo de e7 tapa g8 y g6, y la torre da mate por la columna h.', formas: ['Rh1h7'] },
      { fen: '7k/7R/5N2/8/8/8/8/6K1 b - - 0 1', texto: '**Mate árabe**: la torre da jaque pegada al rey y el caballo la protege.', formas: ['Gf6h7'] },
      { fen: '2kr4/p2n4/B7/8/5B2/8/8/6K1 b - - 0 1', texto: '**Mate de Boden**: dos alfiles que se cruzan delante del rey enrocado largo.', formas: ['Ra6c8', 'Rf4b8'] },
    ],
  },

  // ---------------- 9. Defender ----------------
  'defender-rey#0': {
    ejemplos: [
      {
        fen: '5rk1/pp3ppp/4pn2/8/8/3B4/PPQ2PPP/6K1 b - - 0 1',
        orientacion: 'black',
        texto: 'Dama y alfil apuntan a h7, pero el caballo de f6 lo defiende. **Traé defensores** antes que mover los peones del enroque.',
        formas: ['Rc2h7', 'Gf6h7'],
      },
    ],
  },
  'defender-rey#2': {
    ejemplos: [
      {
        fen: '5rk1/pp3pp1/4p2p/3q3Q/6P1/3B4/PP3P1P/6K1 b - - 0 1',
        orientacion: 'black',
        texto: 'Te atacan el enroque. Con [Qxh5] cambiás la dama blanca, la pieza más peligrosa del ataque.',
        formas: ['Gd5h5'],
      },
    ],
  },
  'defender-con-menos#0': {
    ejemplos: [
      PERPETUO,
      { fen: '8/8/8/8/3b3p/4k3/6K1/8 w - - 0 1', texto: '**Fortaleza**: el peón corona en h1 (casilla clara) y el alfil negro es de casillas oscuras. El rey blanco se queda en la esquina y no hay forma de sacarlo.', formas: ['Gh1'] },
    ],
  },
  'defender-con-menos#4': {
    ejemplos: [{ fen: '6k1/5ppp/8/8/8/5N2/5PPP/6K1 b - - 0 1', orientacion: 'black', texto: 'Si se cambian todos los peones, el caballo blanco solo no puede dar mate: por eso el que va perdiendo cambia **peones**.' }],
  },
  'posicion-peor#0': {
    ejemplos: [{ fen: '2r2rk1/pp2bppp/3p4/3Np3/4P3/8/PPP2PPP/3R1RK1 b - - 0 1', orientacion: 'black', texto: 'El caballo de d5 domina y el alfil negro de e7 es pasivo. Pensá qué quiere el rival y buscá **cambiar su mejor pieza**.', formas: ['Rd5'] }],
  },
  'posicion-peor#1': {
    ejemplos: [{ fen: '2r2rk1/pp3ppp/3pb3/3Np3/4P3/8/PPP2PPP/3R1RK1 b - - 0 1', orientacion: 'black', texto: 'Con [Bxd5] das una pieza común por la mejor pieza del rival: un gran negocio.', formas: ['Ge6d5'] }],
  },
  'posicion-peor#2': {
    ejemplos: [{ fen: desde('1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2'), orientacion: 'black', texto: 'Una posición sólida, sin debilidades: no hace falta "hacer algo". Mejorá las piezas ([Nd7], [Ne7]) y esperá tu momento.' }],
  },

  // ---------------- 10. Convertir ----------------
  'convertir-simplificando#0': { ejemplos: [PIEZA_DE_MAS] },
  'convertir-simplificando#3': {
    ejemplos: [
      { fen: '6k1/2R2ppp/8/8/8/8/1p1r1PPP/4R1K1 w - - 0 1', texto: 'Antes de buscar el mate: frená el peón de b2 ([Rb7]). Sin contrajuego del rival, la torre de más gana sola.', formas: ['Gc7b7', 'Rb2b1'] },
    ],
  },
  'convertir-atacando#0': {
    ejemplos: [{ fen: '5rk1/5p1p/6pQ/6N1/8/8/5PPP/6K1 w - - 0 1', texto: 'Con más piezas y el rey rival débil, lo más rápido es atacar: [Qxh7#].', formas: ['Gh6h7', 'Gg5h7'] }],
  },
  'convertir-atacando#1': {
    ejemplos: [
      {
        fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7 Kxf7 7.Qf3+ Ke6 8.Nc3'),
        texto: 'Un rey en el medio del tablero (e6) es un blanco: todas las piezas blancas lo atacan, y eso vale más que el material.',
        formas: ['Re6', 'Gf3d5', 'Gc4d5'],
      },
    ],
  },
  'ventaja-posicional#1': {
    ejemplos: [
      { fen: '2r3k1/pp3ppp/8/3p4/8/4P3/PP3PPP/2R3K1 w - - 0 1', texto: 'Las negras defienden d5. Abrí un **segundo frente** en el flanco de dama ([b4]–[b5]) para estirar su defensa.', formas: ['Rd5', 'Gb2b4'] },
    ],
  },
  'ventaja-posicional#2': {
    ejemplos: [{ fen: CABALLO_D5, texto: 'Primero las piezas a sus mejores casillas: caballo en d5, torres en la columna c. Recién después se abre el juego.', formas: ['Gd5', 'Gd1c1'] }],
  },
  'ventaja-breve#0': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#'), texto: 'El rival dejó el rey en el centro una jugada de más: [Bxf7+] y [Nd5#] lo castigan.' },
    ],
  },
  'ventaja-breve#3': {
    ejemplos: [{ fen: desde('1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6'), texto: 'Las negras perdieron un tiempo con [g6]: [Nxe5!] aprovecha **ahora**, antes de que se reorganicen.', formas: ['Gf3e5'] }],
  },

  // ---------------- 11. Planes ----------------
  'planes-centro-abierto#0': {
    ejemplos: [
      {
        fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2 d5 9.exd5 Nxd5'),
        texto: 'Leé la posición: los reyes van a enrocar, las blancas tienen un peón aislado en d4 y piezas activas. Plan: usar la actividad antes de que el peón se vuelva débil.',
        formas: ['Rd4'],
      },
    ],
  },
  'planes-centro-cerrado#0': {
    ejemplos: [
      {
        fen: desde('1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7'),
        texto: 'Centro cerrado: las negras juegan en el flanco de rey ([f5]) y las blancas en el de dama ([c5]).',
        formas: ['Gf7f5', 'Gc4c5'],
      },
    ],
  },
  'planes-finales#0': {
    ejemplos: [
      { fen: '8/p4ppp/1p2k3/8/8/1P2K3/P4PPP/8 w - - 0 1', texto: '**Activar el rey**: [Kd4] y de ahí hacia los peones rivales.', formas: ['Ge3d4'] },
      { fen: '8/pp3ppp/4k3/8/8/4K3/PPP2PPP/8 w - - 0 1', texto: '**Crear un peón pasado**: 3 contra 2 en el flanco de dama. Avanzando juntos, uno pasa.', formas: ['Gc2c4', 'Gb2b4'] },
      { fen: '6k1/R4ppp/8/8/8/8/r4PPP/6K1 w - - 0 1', texto: '**Activar la torre**: en la séptima ataca los peones desde el costado y encierra al rey.', formas: ['Ga7f7'] },
    ],
  },

  // ---------------- 12. Cómo pensar ----------------
  'rutina#0': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4'), texto: 'Pasos 1 y 5 en acción: las negras jugaron [Nd4]. Si [Nxe5?] sin mirar, viene [Qg5!] atacando e5 y g2.', formas: ['Gf3e5', 'Rd8g5'] },
    ],
  },
  'rutina#1': {
    ejemplos: [
      {
        fen: desde('1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5'),
        texto: 'Parece que [Nxd5] gana un peón… pero después de [Nxd5 Bxd8 Bb4+] las negras ganan una pieza. El control final lo hubiera visto.',
        formas: ['Gc3d5', 'Rf8b4'],
      },
    ],
  },
  'reloj#0': { ilustracion: 'reloj' },
  'reloj#1': { ilustracion: 'reloj' },
  'analizar#0': {
    ejemplos: [
      { fen: desde('1.e4 e5 2.Qh5 Nc6 3.Bc4 Nf6'), orientacion: 'black', texto: 'Una lección para el cuaderno: [Nf6??] deja mate en f7. En una frase: «antes de desarrollar, mirá qué amenaza la dama».', formas: ['Rh5f7', 'Rc4f7'] },
    ],
  },
  'entrenar#0': { ilustracion: 'entrenamiento' },
  'entrenar#1': { ilustracion: 'progreso' },
  'entrenar#2': { ilustracion: 'entrenamiento' },
  'concreto-manda#0': { ilustracion: 'jerarquia' },
  'concreto-manda#1': {
    ejemplos: [
      {
        fen: desde('1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5 6.Bb5+ c6 7.dxc6 bxc6 8.Qf3 cxb5'),
        texto: 'Sin enrocar y con la dama ya movida… [Qxa8] igual gana la torre. Lo concreto manda sobre los principios.',
        formas: ['Gf3a8'],
      },
    ],
  },
  'concreto-manda#2': {
    ejemplos: [{ fen: '4r1k1/2R2ppp/8/8/8/8/5PPP/6K1 w - - 0 1', texto: 'Tu plan puede esperar: las negras amenazan [Re1#]. Primero [h3] para darle aire al rey.', formas: ['Re8e1', 'Gh2h3'] }],
  },
  'como-perder#0': { ejemplos: [ESPERANZA] },
  'como-perder#2': { ejemplos: [ESPERANZA] },
};
