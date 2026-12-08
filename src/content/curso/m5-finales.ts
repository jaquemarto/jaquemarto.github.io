// Módulo 5 — Finales esenciales: los que hay que saber sí o sí.
import type { Modulo } from '../tipos';

export const finales: Modulo = {
  id: 'm5',
  titulo: '5. Finales esenciales',
  descripcion: 'Regla del cuadrado, oposición, casillas clave, peón de torre, rupturas, Lucena y Philidor. Pocas posiciones que deciden muchísimas partidas.',
  nivel: '800 → 1600',
  lecciones: [
    {
      id: 'cuadrado',
      titulo: 'La regla del cuadrado',
      resumen: '¿Alcanza el rey al peón? Sin calcular.',
      practica: ['pawnEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Rey contra peón solo: ¿lo alcanza antes de que corone? Imaginá un **cuadrado** con un lado que va **desde el peón hasta la casilla de coronación**.\n\n- Si el rey rival **está dentro** del cuadrado (o puede entrar con su jugada), **alcanza** al peón.\n- Si está **afuera**, el peón **corona**.\n\nAcá el peón de a4 tiene que recorrer 4 casillas: el cuadrado va de a4 a e8. El rey negro de h4 está afuera.',
          fen: '8/8/8/8/P6k/8/8/7K w - - 0 1',
          formas: ['Ya4a8', 'Ya8e8', 'Ye8e4', 'Ye4a4', 'Rh4'],
        },
        {
          tipo: 'pregunta',
          texto: 'Ahora el rey negro está en e5 y **juegan negras**. ¿Alcanza al peón?',
          fen: '8/8/8/4k3/P7/8/8/7K b - - 0 1',
          formas: ['Ya4a8', 'Ya8e8', 'Ye8e4', 'Ye4a4'],
          opciones: ['Sí: está dentro del cuadrado', 'No: el peón corona'],
          correcta: 0,
          explicacion: 'e5 está dentro del cuadrado a4–e8. [1...Kd5 2.a5 Kc6] y llega a tiempo.',
        },
        {
          tipo: 'jugar',
          texto: 'El rey negro está fuera del cuadrado. Coroná el peón contra Stockfish.',
          fen: '8/8/8/8/P6k/8/8/7K w - - 0 1',
          objetivo: 'coronar',
          pista: 'No hace falta el rey: empujá el peón.',
        },
      ],
    },
    {
      id: 'oposicion',
      titulo: 'La oposición',
      resumen: 'El duelo de reyes que decide los finales de peones.',
      practica: ['pawnEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Dos reyes están en **oposición** cuando quedan enfrentados en la misma columna (o fila) con **una casilla en el medio**. El que **tiene que mover** pierde terreno: tiene que ceder el paso.\n\n"Tener la oposición" = lograr que, con los reyes enfrentados, le toque mover al **rival**.\n\nEn los finales de rey y peón contra rey, quien gana la oposición casi siempre decide el resultado.',
          fen: '4k3/8/4K3/4P3/8/8/8/8 b - - 0 1',
          formas: ['Ge6', 'Re8'],
        },
        {
          tipo: 'texto',
          titulo: 'Rey delante del peón',
          texto:
            'La regla de oro: **el rey va adelante del peón**, no atrás. Con tu rey en la **sexta fila** delante de tu peón (sin ser peón de torre), **ganás siempre**, mueva quien mueva.\n\nTécnica: si el rey rival se pone enfrente, corré el tuyo al costado; él se pone en oposición; recién ahí avanzá el peón.',
          fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        },
        {
          tipo: 'jugar',
          texto: 'Ganá este final: coroná el peón contra Stockfish.',
          fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Mové el rey al costado (♔d6 o ♔f6). Si el rey negro se pone enfrente, avanzá el peón.',
        },
        {
          tipo: 'texto',
          titulo: 'Defender con la oposición',
          texto:
            'Del otro lado: si el rey del bando débil se pone **delante del peón** y **toma la oposición** en el momento justo, son tablas.\n\nRegla práctica para defender: mantené el rey en la casilla delante del peón; cuando el rey rival avance a tu lado, ponete **enfrentado** a él.',
          fen: '8/4k3/8/4P3/4K3/8/8/8 b - - 0 1',
        },
        {
          tipo: 'jugar',
          texto: 'Ahora jugás con negras y tu objetivo es **tablas**. Aguantá 20 jugadas sin perder.',
          fen: '8/4k3/8/4P3/4K3/8/8/8 b - - 0 1',
          objetivo: 'tablas',
          jugadas: 20,
          pista: 'Primero ♚e6: oposición directa.',
        },
      ],
    },
    {
      id: 'casillas-clave',
      titulo: 'Casillas clave y el peón de torre',
      resumen: 'Dónde tiene que llegar tu rey para ganar.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Cada peón tiene **casillas clave**: si tu rey llega a una de ellas, **el peón corona**, mueva quien mueva.\n\nPara un peón en su segunda, tercera o cuarta fila, las casillas clave son las **tres casillas dos filas más adelante** del peón. Para un peón en e2: d4, e4 y f4.\n\nAcá el rey blanco ya está en una casilla clave (e4). Aunque el peón esté lejos, se gana.',
          fen: '8/8/4k3/8/4K3/8/4P3/8 w - - 0 1',
          formas: ['Gd4', 'Ge4', 'Gf4'],
        },
        {
          tipo: 'jugar',
          texto: 'Ganá: llevá el peón a coronar. Tu rey ya ocupa una casilla clave.',
          fen: '8/8/4k3/8/4K3/8/4P3/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'No empujes el peón enseguida: primero avanzá con el rey manteniendo la oposición.',
        },
        {
          tipo: 'texto',
          titulo: 'El peón de torre: casi siempre tablas',
          texto:
            'Con un peón en la columna **a** o **h**, la técnica no funciona: si el rey defensor llega a la **esquina** de coronación, es **tablas**. No hay forma de echarlo (y si se intenta, aparece el ahogado).\n\nSi defendés: ¡corré a la esquina! Si atacás: tratá de que el rey rival no llegue.',
          fen: '5k2/8/5K2/7P/8/8/8/8 b - - 0 1',
          formas: ['Gh8'],
        },
        {
          tipo: 'jugar',
          texto: 'Jugás con negras. Conseguí las tablas.',
          fen: '5k2/8/5K2/7P/8/8/8/8 b - - 0 1',
          objetivo: 'tablas',
          jugadas: 15,
          pista: 'Andá a la esquina h8 y quedate ahí.',
        },
      ],
    },
    {
      id: 'peones-avanzado',
      titulo: 'Rupturas y peón pasado alejado',
      resumen: 'Dos ideas que ganan finales de peones.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Ruptura**: con tres peones contra tres, uno frente a otro, a veces un sacrificio de peón abre camino para que otro corone.\n\nEl patrón clásico: con peones en a5, b5, c5 contra a7, b7, c7, se juega **b6!**: si [axb6] entonces [c6!], y si [cxb6] entonces [a6!]. Un peón pasa.',
          fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
          formas: ['Gb5b6'],
        },
        {
          tipo: 'jugar',
          texto: 'Probalo vos: coroná un peón con la ruptura.',
          fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',
          objetivo: 'coronar',
          pista: 'Empezá con ♙b6.',
        },
        {
          tipo: 'texto',
          titulo: 'El peón pasado alejado',
          texto:
            'Un **peón pasado** no tiene peones rivales que lo frenen. Si además está **lejos** de los demás (por ejemplo, en la columna a mientras el resto está del otro lado), es un **señuelo**: el rey rival tiene que ir a pararlo… y mientras, tu rey se come los peones del otro flanco.\n\nEn los finales, contá los peones pasados antes de cambiar piezas.',
          fen: '8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1',
          formas: ['Ga4'],
        },
        {
          tipo: 'jugar',
          texto: 'Usá el peón de a4 como señuelo y ganá.',
          fen: '8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1',
          objetivo: 'coronar',
          pista: 'Avanzá el peón de a. Cuando el rey negro vaya a buscarlo, tu rey va por los peones del flanco de rey.',
        },
      ],
    },
    {
      id: 'lucena',
      titulo: 'Finales de torre: la posición de Lucena',
      resumen: 'Cómo ganar torre y peón contra torre: "construir el puente".',
      practica: ['rookEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Los finales de torre son **los más comunes** del ajedrez. Dos posiciones hay que saberlas de memoria: **Lucena** (para ganar) y **Philidor** (para empatar).\n\n**Lucena**: tu peón está en la séptima, tu rey delante de él en la octava, y el rey rival está **cortado** por tu torre. El problema: tu rey no puede salir sin que la torre rival lo persiga con jaques.\n\nLa solución es **"construir el puente"**:\n\n- Llevá tu torre a la **cuarta fila** ([Rf4] acá).\n- Sacá el rey de delante del peón.\n- Cuando la torre rival dé jaques desde atrás, tu rey baja hasta que tu torre **tape el jaque** en la cuarta fila. El puente.',
          fen: '4K3/4P1k1/8/8/8/8/3r4/5R2 w - - 0 1',
          formas: ['Gf1f4', 'Rg7'],
        },
        {
          tipo: 'jugar',
          texto: 'Ganá la posición de Lucena contra Stockfish (coronar y quedar con ventaja decisiva).',
          fen: '4K3/4P1k1/8/8/8/8/3r4/5R2 w - - 0 1',
          objetivo: 'ganar',
          pista: '1.♖f4 y después sacá el rey por d7. Cuando te den jaques, acercá el rey a la torre y tapá con ♖e4 o ♖d4.',
        },
      ],
    },
    {
      id: 'philidor',
      titulo: 'Finales de torre: la defensa de Philidor',
      resumen: 'Cómo empatar torre contra torre y peón.',
      practica: ['rookEndgame'],
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Philidor**: si tu rey está delante del peón rival, se empata con una idea simple:\n\n- Poné tu torre en tu **tercera fila** (la sexta, si jugás con negras): así el rey rival no puede avanzar.\n- **Esperá** con la torre en esa fila.\n- Cuando el rival **avance el peón** a tu tercera fila, la torre se va **al fondo** y da jaques **desde atrás**: el rey rival ya no tiene dónde esconderse.',
          fen: '4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1',
          formas: ['Ga6h6', 'Rd5'],
        },
        {
          tipo: 'jugar',
          texto: 'Jugás con negras: hacé tablas con la defensa de Philidor. Aguantá 25 jugadas.',
          fen: '4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1',
          objetivo: 'tablas',
          jugadas: 25,
          pista: 'Torre en la sexta fila hasta que el peón llegue a e6; después, torre a la primera fila y jaques desde atrás.',
        },
      ],
    },
    {
      id: 'principios-finales',
      titulo: 'Principios de los finales',
      resumen: 'Rey activo, torres activas y peones pasados.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Cuando quedan pocas piezas, el juego cambia:\n\n- **El rey es una pieza de ataque**: llevalo al centro. En el final vale como una pieza más.\n- **Las torres van activas**: detrás de los peones pasados (los propios para empujar, los del rival para frenarlos). Una torre pasiva pierde.\n- **Los peones pasados valen oro**: empujalos.\n- **Si vas ganando, cambiá piezas** (no peones). Si vas perdiendo, cambiá peones (y buscá ahogados, peones de torre o alfiles de distinto color).\n- **No te apures**: en el final hay tiempo. Mejorá tus piezas antes de forzar.',
          fen: '8/5k2/8/3K4/8/8/8/8 w - - 0 1',
        },
        {
          tipo: 'pregunta',
          texto: 'Vas ganando con una pieza de más. ¿Qué conviene cambiar?',
          opciones: ['Peones', 'Piezas', 'Nada'],
          correcta: 1,
          explicacion: 'Con menos piezas en el tablero, tu ventaja pesa más y el rival tiene menos recursos. Los peones, guardalos: son los que coronan.',
        },
        {
          tipo: 'pregunta',
          texto: 'En un final de torres, el rival tiene un peón pasado. ¿Dónde va mejor tu torre?',
          opciones: ['Delante del peón, bloqueando', 'Detrás del peón', 'Al costado, en tu primera fila'],
          correcta: 1,
          explicacion: 'Regla de Tarrasch: las torres van detrás de los peones pasados. Así, cuanto más avanza el peón, más activa queda tu torre.',
        },
      ],
    },
  ],
};
