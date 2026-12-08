// Curso de apertura: el Sistema Londres (1.d4 y 2.Bf4). Un repertorio alternativo con blancas,
// el mismo esquema contra casi todo.
import type { CursoApertura } from '../tipos';

export const londres: CursoApertura = {
  id: 'londres',
  nombre: 'Sistema Londres (blancas)',
  color: 'white',
  nivel: 'inicial',
  resumen:
    'Un sistema, no una apertura: d4, Bf4, e3, Nf3, c3, Nbd2, Bd3 y enroque contra casi todo. Poca teoría, mucho plan. Ideal para jugar partidas rápidas sin memorizar.',
  ideas: [
    'La "casita": peones en d4, e3 y c3; alfiles en f4 y d3; caballos en f3 y d2.',
    'Si el negro ataca tu alfil de f4 con ...Bd6, retirate a g3: no te conviene abrir la columna h al rey.',
    'Ojo con ...Qb6 contra b2: defendé con Qb3, Qc2 o Qc1, o ganá tiempo con Nc3 si el peón de d5 queda colgando.',
    'Planes de ataque: Ne5 con f4, o la ruptura e4 cuando todo esté desarrollado.',
    'Contra el alfil negro en f5, c4 y Qb3 atacan el peón de b7.',
  ],
  capitulos: [
    {
      id: 'contra-d5',
      nombre: 'Contra 1...d5',
      intro: 'La estructura principal. Primero el esquema, después el plan.',
      lineas: [
        {
          id: 'principal',
          nombre: 'El esquema completo (...e6, ...c5, ...b6)',
          etiqueta: 'clave',
          pgn: `1.d4 d5 2.Bf4 {El alfil sale antes de cerrarle la diagonal con e3.} Nf6 3.e3 e6 4.Nf3 c5 5.c3 {La base de la casita: d4 bien sostenido.} Nc6 6.Nbd2 {El caballo de d2 apoya e4 y puede ir a e5 por f3.} Bd6 7.Bg3 {No cambiamos: si ...Bxg3, retomamos con hxg3 y la columna h se abre a nuestro favor.} O-O 8.Bd3 {Todas las piezas apuntan al flanco de rey.} b6 9.Qe2 {Prepara e4 y libera d1 para la torre.} Bb7 10.e4 {¡La ruptura! Abrimos el centro cuando estamos desarrollados.}`,
        },
        {
          id: 'ne5',
          nombre: 'Ataque con Ne5 (8...Qe7)',
          pgn: `1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.Bg3 O-O 8.Bd3 Qe7 9.Ne5 {El caballo salta al centro. Idea: f4 y atacar al rey.} Nd7 10.Ndf3 {Reforzamos e5.}`,
        },
        {
          id: 'bd6-temprano',
          nombre: '4...Bd6',
          pgn: `1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 Bd6 {Desafían al alfil.} 5.Bg3 {Mantenemos el alfil.} O-O 6.Bd3 c5 7.c3 Nc6 8.Nbd2 {La misma casita de siempre.}`,
        },
        {
          id: 'c5-qb6',
          nombre: '2...c5 y ...Qb6',
          pgn: `1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 {Sostenemos d4.} Qb6 {Ataca b2.} 5.Qb3 {Ofrecemos cambiar damas: así las negras no ganan nada.} c4 6.Qc2 {La dama se retira y ahora apunta a h7. El plan: e4.} Nf6 7.Nd2 g6 8.e4 {Rompemos el centro.}`,
        },
        {
          id: 'trampa-qb6',
          nombre: '3...Qb6?! 4.Nc3! (trampa)',
          etiqueta: 'trampa',
          pgn: `1.d4 d5 2.Bf4 c5 3.e3 Qb6?! {La dama sale demasiado pronto.} 4.Nc3! {¡Ofrecemos b2! Si la comen, el peón de d5 queda sin defensa.} Qxb2? 5.Nxd5 {Amenaza Nc7+ ganando la torre.} Bf5 6.Rb1 {Echamos a la dama.} Qxa2 7.Nc7+ {Jaque doble a rey y torre: ganamos material.}`,
        },
        {
          id: 'bf5',
          nombre: '2...Bf5 (espejo)',
          pgn: `1.d4 d5 2.Bf4 Bf5 {Las negras copian.} 3.e3 e6 4.c4 {Con el alfil negro afuera, el peón de b7 queda débil.} Nf6 5.Nc3 c6 6.Qb3 {Atacamos b7.} Qc8 7.Nf3 {Desarrollo. Presión en el flanco de dama.}`,
        },
      ],
    },
    {
      id: 'contra-nf6',
      nombre: 'Contra 1...Nf6 y otras',
      intro: 'India de rey, Holandesa y sorpresas. El esquema casi no cambia.',
      lineas: [
        {
          id: 'india-rey',
          nombre: 'Contra la India de Rey (...g6)',
          etiqueta: 'clave',
          pgn: `1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 {Contra ...g6 el alfil va a e2: d3 sería un blanco de ...e5.} d6 6.h3 {Una casilla de escape para el alfil (h2) y fuera ...Bg4/...Nh5.} c5 7.c3 {La casita.} Qb6 8.Qb3 {Neutralizamos la presión sobre b2.}`,
        },
        {
          id: 'nh5',
          nombre: '2...Nh5 (cazar al alfil)',
          pgn: `1.d4 Nf6 2.Bf4 Nh5 {Quiere cambiar el caballo por el alfil.} 3.Bg5 {Nos vamos con tempo sobre e7.} h6 4.Bh4 g6 5.e3 {Si ...g5, Bg3 y el caballo negro queda en el aire.}`,
        },
        {
          id: 'c5-nf6',
          nombre: '2...c5',
          pgn: `1.d4 Nf6 2.Bf4 c5 3.e3 {Sólido.} e6 4.Nf3 d5 5.c3 {Por otro orden, llegamos al esquema principal.} Nc6 6.Nbd2 {La misma casita de siempre.}`,
        },
        {
          id: 'holandesa',
          nombre: 'Holandesa 1...f5',
          pgn: `1.d4 f5 2.Bf4 Nf6 3.e3 e6 4.Bd3 {El alfil presiona f5.} Be7 5.Nf3 O-O 6.O-O d6 7.c4 {Espacio en el flanco de dama.}`,
        },
        {
          id: 'englund',
          nombre: 'Gambito Englund 1...e5 (trampa)',
          etiqueta: 'trampa',
          pgn: `1.d4 e5?! {El Gambito Englund.} 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3! {¡No 6.Bc3?? Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#! Con 6.Nc3 todo está defendido.} Bb4 7.Rb1 {Con tempo sobre la dama.} Qa3 8.Nd5 {Amenaza Nxc7+ y Rb3. Las blancas ganan.}`,
        },
      ],
    },
  ],
};
