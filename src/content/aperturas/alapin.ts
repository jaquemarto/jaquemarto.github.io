// Curso de apertura: contra la Siciliana (1.e4 c5) jugamos la Alapin, 2.c3.
import type { CursoApertura } from '../tipos';

export const alapin: CursoApertura = {
  id: 'alapin',
  nombre: 'Siciliana Alapin (blancas)',
  color: 'white',
  nivel: 'inicial',
  resumen:
    'La Siciliana es la defensa más popular contra 1.e4 y su teoría es enorme. Con 2.c3 la evitás: preparás d4 para tener dos peones en el centro y jugás posiciones claras, con desarrollo natural.',
  ideas: [
    'La idea de 2.c3 es una sola: jugar d4 y, si cambian, retomar con el peón de c3.',
    'Si la dama negra come en d5, la atacás después con Nc3 (cuando el peón c ya no esté en c3).',
    'Contra ...Nf6 avanzás e5 y echás al caballo: ganás espacio.',
    'Plan típico: Nf3, Be2 o Bd3, enroque corto, Be3 y Nc3.',
    'Si te queda un peón aislado en d4, tus piezas tienen que ser activas: no lo cambies sin razón.',
  ],
  capitulos: [
    {
      id: 'd5',
      nombre: '2...d5',
      intro: 'La respuesta más sólida: las negras atacan e4 enseguida y sacan la dama a d5.',
      lineas: [
        {
          id: 'd5-nf6',
          nombre: '4...Nf6 5.Nf3 Bg4 (línea principal)',
          etiqueta: 'clave',
          pgn: `1.e4 c5 2.c3 {La Alapin: prepara d4.} d5 {Atacan e4 de inmediato.} 3.exd5 Qxd5 {La dama queda en el centro, pero no la podemos atacar con Nc3 todavía (el peón ocupa c3).} 4.d4 {Centro.} Nf6 5.Nf3 Bg4 {Presiona d4 a través del caballo.} 6.Be2 {Rompemos la clavada y preparamos el enroque.} e6 7.h3 {¿Cambiás o te vas?} Bh5 8.O-O Nc6 9.Be3 {Defiende d4 por tercera vez.} cxd4 10.cxd4 {Peón aislado en d4, pero mucho espacio y piezas activas.} Be7 11.Nc3 {¡Con ataque a la dama! Ahora sí. [%cal Gc3d5]} Qd6 12.Qb3 {Apunta a b7 y prepara Rfd1.}`,
        },
        {
          id: 'd5-nc6',
          nombre: '4...Nc6',
          pgn: `1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Nc6 {Presiona d4.} 5.Nf3 Bg4 6.Be2 cxd4 7.cxd4 e6 8.Nc3 {Atacamos la dama con tempo.} Bb4 9.O-O {Si come en c3, retomamos con el peón y tenemos el par de alfiles.} Qa5 10.Bd2 {Desclavamos el caballo. Juego cómodo.}`,
        },
      ],
    },
    {
      id: 'nf6',
      nombre: '2...Nf6',
      intro: 'Atacan e4. Lo avanzamos con tempo y el caballo negro queda en d5, donde lo vamos a seguir molestando.',
      lineas: [
        {
          id: 'nf6-principal',
          nombre: '3.e5 Nd5 4.d4 cxd4 5.Nf3',
          etiqueta: 'clave',
          pgn: `1.e4 c5 2.c3 Nf6 3.e5 {Con tempo: el caballo tiene que moverse.} Nd5 4.d4 cxd4 5.Nf3 {Primero desarrollo; el peón lo recuperamos después.} Nc6 6.Bc4 {Atacamos el caballo de d5.} Nb6 7.Bb3 {El alfil se queda en la diagonal buena.} d5 8.exd6 {Comemos al paso.} Qxd6 9.O-O {Rey a salvo. Ahora Nxd4 o cxd4 cuando convenga.}`,
        },
        {
          id: 'nf6-d6',
          nombre: '4...d6',
          pgn: `1.e4 c5 2.c3 Nf6 3.e5 Nd5 4.d4 d6 {Atacan el peón de e5.} 5.Nf3 {Desarrollo y defensa.} cxd4 6.exd6 {Cambiamos primero en d6.} Qxd6 7.Nxd4 {Centralizamos el caballo.} e6 8.Na3 {Un caballo que va a b5 o c4. [%cal Ga3b5]}`,
        },
      ],
    },
    {
      id: 'otras',
      nombre: 'Otras respuestas',
      intro: '2...e6, 2...Nc6, 2...d6, 2...g6 y 2...e5. En todas: d4 y desarrollo.',
      lineas: [
        {
          id: 'e6',
          nombre: '2...e6',
          pgn: `1.e4 c5 2.c3 e6 3.d4 d5 4.exd5 {Cambiamos para abrir líneas.} exd5 5.Nf3 Nc6 6.Bb5 {Presión sobre c6 y d5.} Bd6 7.O-O Ne7 8.dxc5 {Las negras quedan con el peón aislado en d5.} Bxc5 9.Nbd2 {El caballo va a b3 a pegarle al alfil y vigilar d4. [%cal Gd2b3]}`,
        },
        {
          id: 'nc6',
          nombre: '2...Nc6',
          pgn: `1.e4 c5 2.c3 Nc6 3.d4 cxd4 4.cxd4 d5 5.exd5 Qxd5 6.Nf3 Bg4 7.Be2 e6 8.Nc3 {Con tempo sobre la dama.} Qa5 9.O-O {Desarrollo completo; las blancas tienen más espacio.}`,
        },
        {
          id: 'd6',
          nombre: '2...d6',
          pgn: `1.e4 c5 2.c3 d6 3.d4 Nf6 4.Bd3 {Defendemos e4 con el alfil.} g6 5.h3 {Le quitamos g4 a las piezas negras.} Bg7 6.Nf3 O-O 7.O-O {Centro grande y posición cómoda.}`,
        },
        {
          id: 'g6',
          nombre: '2...g6',
          pgn: `1.e4 c5 2.c3 g6 3.d4 cxd4 4.cxd4 d5 5.e5 {Cerramos el centro: el alfil de g7 apuntará a una pared.} Nc6 6.Nc3 Bg7 7.Bb5 {Presión sobre c6 y desarrollo rápido.}`,
        },
        {
          id: 'e5',
          nombre: '2...e5',
          pgn: `1.e4 c5 2.c3 e5 3.Nf3 Nc6 4.Bc4 {Como en la Italiana: el alfil mira a f7.} Nf6 5.d3 {Sólido. El peón de c3 ya prepara d4.} Be7 6.O-O O-O 7.Re1 {Y las negras tienen un agujero en d5.}`,
        },
      ],
    },
  ],
};
