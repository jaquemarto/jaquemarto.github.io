// Curso de apertura: la Caro-Kann con negras (1.e4 c6). Sólida, con un plan claro y poca teoría
// filosa: el alfil de c8 sale ANTES de cerrar con ...e6.
import type { CursoApertura } from '../tipos';

export const caroKann: CursoApertura = {
  id: 'caro-kann',
  nombre: 'Caro-Kann (negras contra 1.e4)',
  color: 'black',
  nivel: 'inicial',
  resumen:
    'Tu defensa contra 1.e4. Con 1...c6 y 2...d5 discutís el centro sin peones débiles. Lo más importante: el alfil de c8 sale a f5 o g4 antes de jugar ...e6. Estructura sólida y finales buenos.',
  ideas: [
    'Primero ...c6 y ...d5. Después, el alfil a f5 (o g4) y recién ahí ...e6.',
    'Contra el Avance (e5): atacá la cadena con ...c5 y, a veces, ...f6.',
    'En la Clásica, el alfil se retira a g6 y h7 si lo persiguen con h4–h5: no te desesperes.',
    'Si las blancas aíslan su peón de d4 (Panov), bloquealo y cambiá piezas: los finales son tuyos.',
    'Enroque corto casi siempre. Las torres van a c8 y d8.',
  ],
  capitulos: [
    {
      id: 'avance',
      nombre: 'Avance: 3.e5',
      intro: 'La línea más popular en partidas rápidas. El alfil sale a f5 y después atacamos la cadena con ...c5.',
      lineas: [
        {
          id: 'short',
          nombre: '4.Nf3 e6 5.Be2 c5 (sistema Short)',
          etiqueta: 'clave',
          pgn: `1.e4 c6 {Prepara ...d5.} 2.d4 d5 3.e5 {El Avance: las blancas ganan espacio.} Bf5 {¡Antes de ...e6! Así el alfil no queda encerrado.} 4.Nf3 e6 5.Be2 c5 {Atacamos la base de la cadena. Esta es la ruptura clave. [%cal Gc5d4]} 6.O-O Nc6 7.Be3 cxd4 8.Nxd4 Nge7 {El caballo va a c6 o g6; desarrollo cómodo.}`,
        },
        {
          id: 'short-be3',
          nombre: '6.Be3',
          pgn: `1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 6.Be3 {Defiende d4 y presiona c5.} cxd4 7.Nxd4 Ne7 {El caballo va a c6 a presionar al de d4. Si g4, el alfil se retira a g6.}`,
        },
        {
          id: 'nc3-g4',
          nombre: '4.Nc3 e6 5.g4 (agresivo)',
          pgn: `1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nc3 e6 5.g4 {Persiguen al alfil.} Bg6 6.Nge2 c5 {Contraataque en el centro: es la mejor respuesta a un ataque en el flanco.} 7.Be3 Nc6 {Más presión sobre d4.}`,
        },
        {
          id: 'h4',
          nombre: '4.h4',
          pgn: `1.e4 c6 2.d4 d5 3.e5 Bf5 4.h4 {Amenaza g4 y h5 para atrapar al alfil.} h5 {Frenamos: ahora g4 ya no es posible sin perder un peón.} 5.c4 e6 6.Nc3 Ne7 {El caballo va a f5 o c6; el alfil tiene casillas.}`,
        },
        {
          id: 'bd3',
          nombre: '4.Bd3',
          pgn: `1.e4 c6 2.d4 d5 3.e5 Bf5 4.Bd3 {Ofrecen cambiar alfiles.} Bxd3 5.Qxd3 e6 {Ya nos sacamos el alfil "malo" de encima: estamos cómodos.} 6.Nf3 Qb6 7.O-O c5 {La ruptura de siempre.}`,
        },
      ],
    },
    {
      id: 'clasica',
      nombre: 'Clásica: 3.Nc3 (o 3.Nd2) dxe4',
      intro: 'Cambiamos en e4 y sacamos el alfil con tempo sobre el caballo.',
      lineas: [
        {
          id: 'clasica-h4',
          nombre: '5.Ng3 Bg6 6.h4 (línea principal)',
          etiqueta: 'clave',
          pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 {Desarrollo con tempo sobre el caballo.} 5.Ng3 Bg6 6.h4 {Quieren atrapar el alfil con h5.} h6 {Le damos una casilla de escape en h7.} 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 {Cambiamos el alfil: es lo que buscábamos.} 10.Qxd3 e6 11.Bd2 Ngf6 12.O-O-O Be7 {Enroque corto y juego en el flanco de dama con ...c5 o ...Qc7 y ...O-O-O.}`,
        },
        {
          id: 'clasica-nf3',
          nombre: '5.Ng3 Bg6 6.Nf3',
          pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.Nf3 Nd7 7.Bd3 {Ofrecen cambiar alfiles.} e6 {Si Bxg6, hxg6 y la columna h queda abierta para nuestra torre.} 8.O-O Ngf6 9.Re1 Be7 {Desarrollo completo.}`,
        },
        {
          id: 'clasica-nc5',
          nombre: '5.Nc5',
          pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Nc5 {Atacan b7.} b6 {Echamos al caballo.} 6.Nb3 e6 7.Nf3 Nf6 {Desarrollo normal.}`,
        },
        {
          id: 'clasica-bd3',
          nombre: '5.Bd3? Qxd4',
          etiqueta: 'rara',
          pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Bd3? {Un error común: deja d4 sin defensa.} Qxd4 {¡Ganamos un peón!} 6.Ne2 Qd8 {La dama vuelve a casa con un peón de más.}`,
        },
      ],
    },
    {
      id: 'cambio',
      nombre: 'Cambio y Panov: 3.exd5 cxd5',
      intro: 'Estructura simétrica (Cambio) o peón aislado blanco (Panov). En las dos, desarrollo natural.',
      lineas: [
        {
          id: 'cambio-bd3',
          nombre: 'Cambio: 4.Bd3',
          etiqueta: 'clave',
          pgn: `1.e4 c6 2.d4 d5 3.exd5 cxd5 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 {El alfil sale antes de ...e6, como siempre.} 7.Qb3 {Ataca b7.} Qd7 {Defendemos b7.} 8.Nd2 e6 9.Ngf3 Bxf3 10.Nxf3 Bd6 {Cambiamos el alfil de f4 y estamos iguales.}`,
        },
        {
          id: 'panov',
          nombre: 'Panov: 4.c4',
          pgn: `1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4 {El ataque Panov.} Nf6 5.Nc3 e6 6.Nf3 Be7 7.cxd5 Nxd5 {Bloqueamos el peón aislado en d4 desde d5.} 8.Bd3 Nc6 9.O-O O-O {Plan: cambiar piezas y atacar el peón aislado.}`,
        },
      ],
    },
    {
      id: 'otras',
      nombre: 'Dos Caballos, Fantasía y otras',
      intro: 'Respuestas de las blancas que evitan 2.d4 o lo juegan con f3.',
      lineas: [
        {
          id: 'dos-caballos',
          nombre: 'Dos Caballos: 2.Nc3 d5 3.Nf3',
          pgn: `1.e4 c6 2.Nc3 d5 3.Nf3 Bg4 4.h3 Bxf3 {Cambiamos: con ...Bh5 las blancas ganan tiempo con g4.} 5.Qxf3 e6 6.d4 Nf6 7.Bd3 dxe4 8.Nxe4 Qxd4 {Comemos el peón: las blancas tienen algo de desarrollo, pero estamos bien.} 9.O-O Be7 {Desarrollo y enroque.}`,
        },
        {
          id: 'fantasia',
          nombre: 'Fantasía: 3.f3',
          pgn: `1.e4 c6 2.d4 d5 3.f3 {Sostienen e4 con el peón.} e6 {Sólido: preparamos ...c5 y ...Bb4.} 4.Nc3 Nd7 5.Be3 Bb4 {Clavamos al caballo que defiende e4.}`,
        },
        {
          id: 'kia',
          nombre: '2.d3 (Ataque Indio de Rey)',
          pgn: `1.e4 c6 2.d3 d5 3.Nd2 e5 {Tomamos el centro nosotros.} 4.Ngf3 Bd6 5.g3 Nf6 6.Bg2 O-O 7.O-O Re8 {Defendemos e5 con la torre. Igualdad cómoda.}`,
        },
        {
          id: 'c4',
          nombre: '2.c4',
          pgn: `1.e4 c6 2.c4 d5 3.exd5 cxd5 4.cxd5 Nf6 {Recuperamos el peón con el caballo.} 5.Nc3 Nxd5 6.Nf3 Nc6 {Desarrollo libre.}`,
        },
      ],
    },
  ],
};
