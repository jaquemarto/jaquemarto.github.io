// Curso de apertura: con negras contra 1.d4 jugamos la Defensa Eslava (1...d5 2.c4 c6).
// Misma idea que la Caro-Kann: ...c6, ...d5 y el alfil de c8 afuera antes de ...e6.
// Incluye cómo responder al Londres, al Colle, y a 1.c4, 1.Nf3 y otras primeras jugadas.
import type { CursoApertura } from '../tipos';

export const eslava: CursoApertura = {
  id: 'eslava',
  nombre: 'Eslava y sistemas (negras contra 1.d4 y otras)',
  color: 'black',
  nivel: 'intermedio',
  resumen:
    'La hermana de la Caro-Kann contra 1.d4: ...d5 y ...c6, con el alfil saliendo a f5 antes de cerrar con ...e6. También aprendés a responder al Sistema Londres, al Colle, a 1.c4, 1.Nf3 y a las rarezas.',
  ideas: [
    'Con ...c6 defendés d5 sin encerrar tu alfil de c8: sacalo a f5 o g4.',
    'Si las blancas cambian en d5 (Cambio), la estructura es simétrica: desarrollo y cuidado con Qb3 contra b7.',
    'Si Nh4 persigue a tu alfil, retirate a g6: si cambia, se te abre la columna h.',
    'Contra los sistemas tranquilos (Londres, Colle), jugá ...c5 y presioná d4.',
    'Contra 1.c4 o 1.Nf3, el mismo esquema: ...c6, ...d5, ...Nf6.',
  ],
  capitulos: [
    {
      id: 'principal',
      nombre: 'Eslava principal: 3.Nf3 Nf6 4.Nc3',
      intro: 'Comemos en c4 y sacamos el alfil a f5. Si las blancas recuperan el peón, igualamos con desarrollo.',
      lineas: [
        {
          id: 'a4',
          nombre: '4...dxc4 5.a4 Bf5',
          etiqueta: 'clave',
          pgn: `1.d4 d5 2.c4 c6 {La Eslava: defendemos d5 sin encerrar al alfil de c8.} 3.Nf3 Nf6 4.Nc3 dxc4 {Tomamos el peón; las blancas tendrán que gastar tiempo en recuperarlo.} 5.a4 {Impide ...b5.} Bf5 {¡El alfil afuera antes de ...e6!} 6.e3 e6 7.Bxc4 Bb4 {Clavamos al caballo de c3.} 8.O-O O-O 9.Qe2 Nbd7 {Desarrollo completo e igualdad.}`,
        },
        {
          id: 'e3-b5',
          nombre: '5.e3 b5',
          pgn: `1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.e3 {Quieren recuperar el peón con el alfil.} b5 {Lo defendemos.} 6.a4 b4 {Echamos al caballo.} 7.Na2 e6 8.Bxc4 Be7 {Desarrollo y enroque. Estamos bien.}`,
        },
        {
          id: 'nh4',
          nombre: '4.e3 Bf5 5.Nc3 e6 6.Nh4',
          pgn: `1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.e3 Bf5 5.Nc3 e6 6.Nh4 {Persiguen al alfil.} Bg6 {Nos quedamos en la diagonal.} 7.Nxg6 hxg6 {La columna h abierta es para nuestra torre.}`,
        },
        {
          id: 'qc2',
          nombre: '4.Qc2',
          pgn: `1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Qc2 {Impide ...Bf5.} dxc4 {Desviamos a la dama.} 5.Qxc4 Bf5 {Y ahora el alfil sale igual.} 6.g3 e6 7.Bg2 Nbd7 8.O-O Be7 {Desarrollo sólido.}`,
        },
      ],
    },
    {
      id: 'cambio-semi',
      nombre: 'Cambio y 3.Nc3',
      intro: 'El Cambio (3.cxd5) busca tablas y presión con Qb3. Con 3.Nc3 y e3 jugamos la Semi-Eslava Meran.',
      lineas: [
        {
          id: 'cambio',
          nombre: 'Cambio: 3.cxd5',
          etiqueta: 'clave',
          pgn: `1.d4 d5 2.c4 c6 3.cxd5 cxd5 {Estructura simétrica.} 4.Nc3 Nf6 5.Bf4 Nc6 6.e3 Bf5 7.Nf3 e6 {Todo natural. Si Qb3, respondemos ...Bb4.} 8.Qb3 Bb4 {Clavamos al caballo y defendemos b7 indirectamente.}`,
        },
        {
          id: 'meran',
          nombre: '3.Nc3 Nf6 4.e3 e6 (Meran)',
          pgn: `1.d4 d5 2.c4 c6 3.Nc3 Nf6 4.e3 {Ahora el alfil de c8 no sale tan fácil a f5…} e6 {…así que jugamos la Semi-Eslava.} 5.Nf3 Nbd7 6.Bd3 dxc4 7.Bxc4 b5 {Ganamos tiempo sobre el alfil.} 8.Bd3 Bb7 {El alfil sale a la gran diagonal. Plan: ...a6 y ...c5.}`,
        },
      ],
    },
    {
      id: 'sistemas',
      nombre: 'Contra Londres, Colle y otros',
      intro: 'Si las blancas no juegan 2.c4, no hace falta ...c6: atacamos d4 con ...c5.',
      lineas: [
        {
          id: 'londres',
          nombre: 'Contra el Londres: 2.Bf4 c5',
          etiqueta: 'clave',
          pgn: `1.d4 d5 2.Bf4 c5 {Atacamos el centro enseguida.} 3.e3 Nc6 4.c3 Qb6 {Presión sobre b2 y d4.} 5.Qb3 c4 {Echamos a la dama.} 6.Qc2 e5! {¡Golpe central!} 7.dxe5 Bf5 {Con tempo sobre la dama. Juego activo para las negras.}`,
        },
        {
          id: 'londres-nf3',
          nombre: 'Londres con 4.Nf3',
          pgn: `1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.Nf3 Bg4 {Clavamos al caballo.} 5.c3 e6 6.Qb3 Qd7 {Defendemos b7 con la dama. Desarrollo normal después.}`,
        },
        {
          id: 'colle',
          nombre: 'Colle: 2.Nf3 Nf6 3.e3',
          pgn: `1.d4 d5 2.Nf3 Nf6 3.e3 Bf5 {El alfil sale antes que el de d3 blanco.} 4.Bd3 Bxd3 5.Qxd3 e6 {Cambiamos alfiles y el resto es fácil.} 6.O-O Nbd7 {Plan: ...Bd6, ...O-O y ...c5.}`,
        },
        {
          id: 'torre',
          nombre: 'Torre: 3.Bg5',
          pgn: `1.d4 d5 2.Nf3 Nf6 3.Bg5 Ne4 {Atacamos al alfil.} 4.Bf4 c5 5.e3 Nc6 {Activos en el centro.}`,
        },
        {
          id: 'blackmar',
          nombre: 'Blackmar-Diemer: 2.e4',
          pgn: `1.d4 d5 2.e4 {Un gambito.} dxe4 3.Nc3 Nf6 4.f3 exf3 {Aceptamos.} 5.Nxf3 g6 {El alfil a g7 y enroque: un peón de más y rey seguro.} 6.Bc4 Bg7 7.O-O O-O`,
        },
      ],
    },
    {
      id: 'flanco',
      nombre: 'Contra 1.c4, 1.Nf3 y rarezas',
      intro: 'El mismo esquema: ...c6, ...d5 y ...Nf6.',
      lineas: [
        {
          id: 'inglesa',
          nombre: '1.c4 c6',
          pgn: `1.c4 c6 2.Nf3 d5 3.e3 Nf6 4.Nc3 e6 {Estructura de la Semi-Eslava.} 5.d4 Nbd7 {Y si 5.b3, también ...Nbd7 y ...Bd6.}`,
        },
        {
          id: 'inglesa-e4',
          nombre: '1.c4 c6 2.e4',
          pgn: `1.c4 c6 2.e4 d5 {Como en la Caro-Kann contra 2.c4.} 3.exd5 cxd5 4.cxd5 Nf6 5.Nc3 Nxd5 {Desarrollo libre.}`,
        },
        {
          id: 'reti',
          nombre: '1.Nf3 d5 2.g3',
          pgn: `1.Nf3 d5 2.g3 Nf6 3.Bg2 c6 {Sólido: d5 bien sostenido.} 4.O-O Bg4 {El alfil sale. Después ...e6 y ...Nbd7.}`,
        },
        {
          id: 'larsen',
          nombre: '1.b3',
          pgn: `1.b3 e5 {¡Ocupamos el centro! El alfil de b2 va a chocar contra e5.} 2.Bb2 Nc6 3.e3 d5 {Dos peones en el centro.}`,
        },
        {
          id: 'bird',
          nombre: '1.f4 (Bird)',
          pgn: `1.f4 d5 2.Nf3 Nf6 3.e3 g6 {El alfil en g7 apunta a la gran diagonal, debilitada por f4.} 4.Be2 Bg7 5.O-O O-O`,
        },
      ],
    },
  ],
};
