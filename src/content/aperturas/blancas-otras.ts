// Curso de apertura: con 1.e4, qué hacer contra todo lo que no sea 1...e5 ni 1...c5.
import type { CursoApertura } from '../tipos';

export const blancasOtras: CursoApertura = {
  id: 'blancas-otras',
  nombre: '1.e4 contra el resto (blancas)',
  color: 'white',
  nivel: 'intermedio',
  resumen:
    'Francesa, Caro-Kann, Escandinava, Pirc, Moderna, Alekhine y rarezas. Contra la Francesa y la Caro jugamos el Avance (e5): mismo plan, mismo tipo de posición. Contra el resto, centro con d4 y desarrollo.',
  ideas: [
    'Avance (Francesa y Caro): el peón de e5 te da espacio en el flanco de rey. Sostenelo con d4, c3 y Nf3.',
    'Las negras siempre atacan tu cadena con ...c5 y ...f6. Defendé la base (d4) antes que nada.',
    'Escandinava: atacá la dama con Nc3 y desarrollate ganando tiempos.',
    'Pirc y Moderna: las negras te regalan el centro. Tomalo con e4 y d4, desarrollate y enrocá.',
    'Alekhine: el caballo negro rebota; no persigas de más. Con Nf3 y Be2 te quedás con el espacio.',
  ],
  capitulos: [
    {
      id: 'francesa',
      nombre: 'Francesa: el Avance (1...e6)',
      intro: '1.e4 e6 2.d4 d5 3.e5. Cerramos el centro y el alfil de c8 negro queda encerrado detrás de sus peones.',
      lineas: [
        {
          id: 'fr-qb6',
          nombre: '5...Qb6 6.a3',
          etiqueta: 'clave',
          pgn: `1.e4 e6 2.d4 d5 3.e5 {El Avance: ganamos espacio. El alfil negro de c8 queda encerrado.} c5 {El golpe típico contra la base de la cadena.} 4.c3 {Sostenemos d4.} Nc6 5.Nf3 Qb6 {Tres piezas contra d4.} 6.a3 {Prepara b4 para ganar espacio en el flanco de dama.} c4 {Cierran el flanco de dama.} 7.Nbd2 {El caballo vigila c4 y puede ir a f1–g3 o b1.} Na5 8.Be2 Bd7 9.O-O {Rey a salvo. Nuestro juego está en el flanco de rey.}`,
        },
        {
          id: 'fr-nge7',
          nombre: '6...Nge7',
          pgn: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.a3 Nge7 {El caballo va a f5 para seguir presionando d4.} 7.b4 {Ganamos espacio y presionamos c5.} cxd4 8.cxd4 Nf5 9.Bb2 {El alfil defiende d4.} Be7 10.Bd3 {Desafiamos al caballo de f5.}`,
        },
        {
          id: 'fr-bd7',
          nombre: '5...Bd7',
          pgn: `1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Bd7 {Desarrolla el alfil malo.} 6.Be2 Nge7 7.O-O {Rey a salvo.} Nf5 8.dxc5 {Cambiamos y nos quedamos con la casilla d4.} Bxc5 9.Bd3 {Desafiamos al caballo.}`,
        },
      ],
    },
    {
      id: 'caro',
      nombre: 'Caro-Kann: el Avance (1...c6)',
      intro: '1.e4 c6 2.d4 d5 3.e5. Igual que contra la Francesa, pero acá el alfil negro sale antes a f5.',
      lineas: [
        {
          id: 'ck-nd7',
          nombre: '3...Bf5 4.Nf3 e6 5.Be2 Nd7',
          etiqueta: 'clave',
          pgn: `1.e4 c6 2.d4 d5 3.e5 {Espacio.} Bf5 {El alfil sale antes de cerrar con ...e6.} 4.Nf3 {El sistema Short: sencillo.} e6 5.Be2 {Desarrollo y enroque.} Nd7 6.O-O Ne7 7.c3 {Sostenemos d4.} h6 8.Nbd2 {El caballo puede ir a b3 o a h4 para pegarle al alfil.}`,
        },
        {
          id: 'ck-c5',
          nombre: '5...c5',
          pgn: `1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 {Atacan la base.} 6.O-O {Primero el rey.} Nc6 7.c3 {Sostenemos d4. Si cambian en d4, retomamos con el peón.}`,
        },
        {
          id: 'ck-3c5',
          nombre: '3...c5',
          pgn: `1.e4 c6 2.d4 d5 3.e5 c5 {Las negras pierden un tiempo con el peón c.} 4.dxc5 {Comemos: el alfil negro tendrá que gastar otra jugada para recuperar.} e6 5.Nf3 Bxc5 6.Bd3 {Desarrollo con ventaja de tiempo.} Nc6 7.O-O`,
        },
      ],
    },
    {
      id: 'escandinava',
      nombre: 'Escandinava (1...d5)',
      intro: '1.e4 d5 2.exd5. Si come la dama, la atacamos con Nc3. Si juegan 2...Nf6, nos quedamos con un centro ideal.',
      lineas: [
        {
          id: 'esc-qa5',
          nombre: '3...Qa5',
          etiqueta: 'clave',
          pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 {Desarrollo con tempo: la dama tiene que moverse.} Qa5 4.d4 Nf6 5.Nf3 Bf5 6.Bc4 {Desarrollo natural.} e6 7.Bd2 {Ojo: la dama de a5 mira al caballo de c3. El alfil lo protege y prepara Nd5 o Qe2.} c6 8.Qe2 {Y enroque largo o corto. Las blancas van adelante en desarrollo.}`,
        },
        {
          id: 'esc-qd6',
          nombre: '3...Qd6',
          pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd6 {La variante moderna.} 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bf5 7.O-O e6 8.Re1 {Todo desarrollado. Ideas: Ne5, Bg5, Ne4 con tempo.}`,
        },
        {
          id: 'esc-qd8',
          nombre: '3...Qd8',
          pgn: `1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 {La retirada más segura.} 4.d4 Nf6 5.Nf3 Bg4 6.h3 {¿Cambiás o te vas?} Bxf3 7.Qxf3 {Nos quedamos con el par de alfiles.} c6 8.Be3 e6 9.Bd3 {Y enroque largo o corto.}`,
        },
        {
          id: 'esc-nf6',
          nombre: '2...Nf6',
          pgn: `1.e4 d5 2.exd5 Nf6 {Recuperan el peón con el caballo.} 3.d4 Nxd5 4.Nf3 {Desarrollo.} Bg4 5.Be2 e6 6.O-O Nc6 7.c4 {Echamos al caballo y ganamos espacio.} Nb6 8.Nc3 Be7 9.Be3 {Centro fuerte: d4 y c4.}`,
        },
        {
          id: 'esc-portuguesa',
          nombre: '2...Nf6 3.d4 Bg4 (Portuguesa)',
          pgn: `1.e4 d5 2.exd5 Nf6 3.d4 Bg4 {La Portuguesa: un gambito.} 4.Bb5+ {Jaque para desviar.} c6 5.dxc6 Nxc6 6.Bxc6+ bxc6 7.Nf3 {Un peón de más y estructura sana.}`,
        },
      ],
    },
    {
      id: 'pirc',
      nombre: 'Pirc y Moderna (1...d6 / 1...g6)',
      intro: 'Las negras nos dejan el centro y atacan después. Sistema clásico: Nc3, Nf3, Be2 y enroque.',
      lineas: [
        {
          id: 'pirc-bg4',
          nombre: 'Pirc 6...Bg4',
          etiqueta: 'clave',
          pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2 {El sistema clásico: desarrollo y enroque.} O-O 6.O-O Bg4 7.Be3 Nc6 8.Qd2 {Conecta las torres y vigila h6.} e5 9.d5 {Cerramos el centro con tempo sobre el caballo.} Ne7 10.Rad1 {Las torres al centro.}`,
        },
        {
          id: 'pirc-c6',
          nombre: 'Pirc 6...c6',
          pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2 O-O 6.O-O c6 {Prepara ...b5.} 7.a4 {Le quitamos b5.} Nbd7 8.h3 {Le quitamos g4 a las piezas negras.} e5 9.Be3 {Desarrollo completo.}`,
        },
        {
          id: 'moderna',
          nombre: 'Moderna 1...g6',
          pgn: `1.e4 g6 2.d4 Bg7 3.Nc3 d6 4.Nf3 a6 {Quiere ...b5 y ...Bb7.} 5.Be2 b5 6.O-O Bb7 7.Re1 {Protege e4 y prepara Bf1.} Nd7 8.Bf1 {Plan simple: después a4 contra el flanco de dama negro.}`,
        },
        {
          id: 'pirc-e5',
          nombre: '3...e5',
          pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 e5 {Ahora es una Philidor.} 4.Nf3 Nbd7 5.Bc4 {El alfil apunta a f7.} Be7 6.O-O O-O 7.Re1 c6 8.a4 {Espacio y casilla a2 para el alfil.}`,
        },
      ],
    },
    {
      id: 'alekhine',
      nombre: 'Alekhine (1...Nf6) y rarezas',
      intro: 'El caballo negro invita a avanzar. Avanzamos lo justo y nos desarrollamos.',
      lineas: [
        {
          id: 'alekhine-bg4',
          nombre: 'Alekhine 4...Bg4',
          etiqueta: 'clave',
          pgn: `1.e4 Nf6 2.e5 {Con tempo.} Nd5 3.d4 d6 4.Nf3 {La variante moderna: sin exagerar.} Bg4 5.Be2 e6 6.O-O Be7 7.c4 {Ahora sí, echamos al caballo.} Nb6 8.h3 Bh5 9.Nc3 {Gran centro y desarrollo fácil.}`,
        },
        {
          id: 'alekhine-g6',
          nombre: 'Alekhine 4...g6',
          pgn: `1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 g6 5.Bc4 {Atacamos el caballo.} Nb6 6.Bb3 Bg7 7.O-O O-O 8.h3 {Prevenimos ...Bg4.}`,
        },
        {
          id: 'alekhine-dxe5',
          nombre: 'Alekhine 4...dxe5',
          pgn: `1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 dxe5 5.Nxe5 {El caballo queda muy bien centralizado.} g6 6.Bc4 c6 7.O-O Bg7 8.Re1 {Todo apunta al centro.}`,
        },
        {
          id: 'nimzowitsch',
          nombre: '1...Nc6 (Nimzowitsch)',
          pgn: `1.e4 Nc6 2.Nf3 {Si juegan 2...e5, es nuestra Italiana.} d6 3.d4 Nf6 4.Nc3 Bg4 5.Be3 {Desarrollo, centro y enroque largo o corto.} e6 6.h3 Bh5 7.d5 {Avanzamos con ganancia de tiempo: el caballo de c6 tiene que moverse y ganamos espacio en el centro.}`,
        },
        {
          id: 'owen',
          nombre: '1...b6 (Owen)',
          pgn: `1.e4 b6 2.d4 Bb7 3.Bd3 {Defendemos e4 con el alfil.} e6 4.Nf3 c5 5.c3 {Sostenemos d4.} Nf6 6.Qe2 {La dama también protege e4.}`,
        },
        {
          id: 'san-jorge',
          nombre: '1...a6 (San Jorge)',
          pgn: `1.e4 a6 2.d4 b5 3.Nf3 Bb7 4.Bd3 {Defendemos e4.} Nf6 5.Qe2 {Centro sólido y desarrollo rápido.}`,
        },
      ],
    },
  ],
};
