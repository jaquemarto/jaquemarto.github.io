// Curso de apertura: la Italiana con blancas (1.e4 e5 2.Nf3 Nc6 3.Bc4) y qué hacer
// si las negras no juegan 2...Nc6. Cada línea se aprende y se repasa por separado.
import type { CursoApertura } from '../tipos';

// Las variantes que comparten una posición enseñan la misma idea en ese tramo.
const PEON_REY = `1.e4 {El peón ocupa el centro, controla d5 y abre la diagonal del alfil de f1.}
  e5 {Las negras también ocupan el centro. Su peón controla d4 y le da salida al alfil de f8.}
  2.Nf3 {El caballo sale de g1 con una amenaza sobre e5. Además, despeja una de las dos casillas del enroque.}`;
const ITALIANA = `${PEON_REY} Nc6 {El caballo sale de b8 y defiende el peón de e5.}
  3.Bc4 {Desde c4 el alfil apunta a f7, un peón que solo defiende el rey. Al salir de f1 deja listo el enroque corto. [%cal Gc4f7]}`;
const GIUOCO = `${ITALIANA} Bc5 {Las negras también sacan su alfil hacia el centro. Desde c5 apunta a tu peón de f2.}
  4.c3 {El peón de c3 va a sostener el avance d4. El caballo de b1 tendrá otra salida por d2.}`;
const PIANISSIMO = `${GIUOCO} Nf6 {El caballo de g8 entra en juego y ataca e4.}
  5.d3 {El peón de d3 defiende e4 y abre la diagonal del alfil de c1. Así podés preparar d4 sin apuro.}`;
const DOS_CABALLOS = `${ITALIANA} Nf6 {Las negras desarrollan su segundo caballo con una amenaza sobre e4.}
  4.d3 {Sostenés e4 con un peón y abrís el paso al alfil de c1.}`;
const PETROV = `${PEON_REY} Nf6 {Las negras responden a la amenaza sobre e5 atacando tu peón de e4.}
  3.Nxe5 {El caballo captura el peón de e5. Ahora importa si las negras lo echan antes de recuperar en e4.}`;
const ENROQUES = `6.O-O {El rey sale de la columna e y la torre llega a f1, cerca del centro.}
  O-O {Las negras también ponen a salvo el rey y traen la torre de h8 a f8.}
  7.Re1 {Detrás del peón de e4, la torre lo defiende y prepara la apertura del centro con d4.}`;
const RETIRADA_ALFILES = `a6 {El peón deja libre a7 para el alfil de c5 y sostiene un posible avance a b5.}
  8.Bb3 {El alfil conserva la diagonal hacia f7 y gana una retirada a c2 si lo persiguen con el caballo.}
  Ba7 {El alfil negro sigue apuntando a f2 desde una casilla donde d4 ya no lo atacará.}
  9.h3 {Tu peón controla g4. El alfil negro ya no puede ir allí tranquilamente a clavar el caballo de f3.}`;

export const italiana: CursoApertura = {
  id: 'italiana',
  nombre: 'Apertura Italiana (blancas)',
  color: 'white',
  nivel: 'inicial',
  resumen:
    'Llevá el alfil a c4, poné tu rey a salvo y prepará el avance d4. En cada variante vas a ver cómo cambia ese plan según la respuesta de las negras.',
  ideas: [
    'El alfil de c4 apunta a f7, el punto débil de las negras.',
    'Plan "Giuoco Pianissimo": c3, d3, enroque, Re1, a4 y Nbd2–f1–g3. Sin apuro.',
    'Si las negras se descuidan, la ruptura d4 abre el centro a tu favor.',
    'El caballo de b1 casi siempre va a d2 (no a c3, que tapa al peón c).',
    'Desde b3 el alfil sigue apuntando a f7 y puede retirarse a c2 si lo atacan con ...Na5.',
  ],
  capitulos: [
    {
      id: 'giuoco',
      nombre: 'Giuoco Piano: 3...Bc5',
      intro: 'La respuesta más natural: las negras copian la idea y ponen su alfil en c5. Jugamos el plan lento con c3 y d3.',
      lineas: [
        {
          id: 'gp-principal',
          nombre: 'Línea principal (5...d6)',
          etiqueta: 'clave',
          pgn: `${PIANISSIMO} d6 {El peón sostiene e5 y permite que salga el alfil de c8.}
            ${ENROQUES} ${RETIRADA_ALFILES} h6 {El peón controla g5 y dificulta que tu alfil de c1 clave el caballo de f6.}
            10.Nbd2 {Sale el caballo de b1. Como la torre ya dejó f1, más adelante el caballo puede pasar por f1 camino a g3. [%cal Gd2f1,Gf1g3]}`,
        },
        {
          id: 'gp-enroque',
          nombre: '5...O-O (enroque rápido)',
          pgn: `${PIANISSIMO} O-O {El rey negro se aparta antes de abrir el centro con d5.}
            6.O-O {También ponés tu rey a salvo y activás la torre de h1.}
            d5 {El peón de d5 ataca a la vez el alfil de c4 y el peón de e4.}
            7.exd5 {Quitás el peón que amenazaba a tu alfil.} Nxd5 {El caballo de f6 recupera en d5 y ocupa el centro.}
            8.Re1 {Con la columna despejada, la torre ataca el peón de e5.}
            Bg4 {El alfil de c8 clava tu caballo de f3 contra la dama de d1.}
            9.h3 {Atacás el alfil que clava tu caballo y lo obligás a decidir.}
            Bh5 {El alfil se retira y conserva la clavada por la diagonal h5–d1.}
            10.Nbd2 {El caballo de b1 llega a d2, desde donde puede saltar a e4.}`,
        },
        {
          id: 'gp-a6',
          nombre: '5...a6 6.O-O d6 7.a4',
          pgn: `${PIANISSIMO} a6 {Las negras le preparan una retirada en a7 al alfil y sostienen un futuro b5.}
            6.O-O {Completás el enroque antes de ganar espacio en el flanco de dama.}
            d6 {El peón negro defiende e5 y libera la diagonal del alfil de c8.}
            7.a4 {Tu peón disputa b5 y deja libre a2, otra retirada para el alfil de c4.}
            O-O {El rey negro sale del centro.} 8.h3 {Controlás g4 para evitar la clavada del caballo de f3.}
            Ba7 {El alfil de c5 conserva la diagonal y se aparta del futuro avance d4.}
            9.Re1 {La torre sostiene el peón de e4.} h6 {Las negras controlan g5 antes de completar el desarrollo.}
            10.Nbd2 {Le das juego al caballo de b1 por d2, con f1 disponible para continuar hacia el flanco de rey.}`,
        },
        {
          id: 'gp-d5',
          nombre: '5...d5?! 7.Qb3! (ataque doble)',
          etiqueta: 'clave',
          pgn: `${PIANISSIMO} d5?! {Las negras atacan tu alfil de c4 y el peón de e4 mientras su rey sigue en e8.}
            6.exd5 {Eliminás el peón que amenaza a tu alfil.} Nxd5 {El caballo de f6 recupera en d5 y tapa la diagonal c4–f7.}
            7.Qb3! {La dama apunta a b7 y queda detrás de tu alfil en la diagonal hacia f7. El alfil también ataca al caballo de d5. [%cal Gb3b7,Gc4d5]}
            Nf6 {El caballo se retira y deja abierta la diagonal hacia f7.}
            8.Bxf7+ {El alfil toma el peón con jaque. La dama de b3 lo protege a lo largo de la diagonal.}
            Kf8 {El rey se aparta del jaque y pierde el derecho a enrocar.}
            9.O-O {Asegurás tu propio rey con un peón de ventaja.}`,
        },
        {
          id: 'gp-qe7',
          nombre: '4...Qe7 (defensa de dama)',
          pgn: `${GIUOCO} Qe7 {La dama refuerza e5, pero las negras todavía tienen el rey en el centro.}
            5.d4 {Tu peón de c3 sostiene d4. Desde allí atacás el alfil de c5 y desafiás el peón de e5.}
            Bb6 {El alfil retrocede y sigue apuntando a f2.}
            6.O-O {Enrocás antes de que haya más cambios en el centro.} d6 {El peón negro sostiene e5.}
            7.a4 {Preparás a5 para ganar espacio atacando al alfil de b6.} a6 {Las negras habilitan a7 como refugio para el alfil.}
            8.d5 {El peón gana espacio y ataca al caballo de c6.} Nb8 {El caballo vuelve a su casilla inicial para escapar del ataque.}
            9.a5 {El peón ataca el alfil de b6 y las blancas ganan más espacio en ese flanco.}`,
        },
      ],
    },
    {
      id: 'dos-caballos',
      nombre: 'Dos Caballos: 3...Nf6',
      intro: 'Las negras atacan e4. Lo defendemos con d3, tranquilo y sólido, y pasamos al mismo tipo de posición.',
      lineas: [
        {
          id: 'dc-bc5',
          nombre: '4.d3 Bc5 (transposición)',
          pgn: `${DOS_CABALLOS} Bc5 {El alfil se activa y apunta a f2 por la diagonal c5–f2.}
            5.c3 {Preparás d4 y dejás libre c2 para una futura retirada de tu alfil.}
            d6 {Las negras sostienen e5. La posición coincide con la línea lenta del Giuoco Piano.}
            ${ENROQUES} ${RETIRADA_ALFILES}`,
        },
        {
          id: 'dc-be7',
          nombre: '4.d3 Be7',
          pgn: `${DOS_CABALLOS} Be7 {El alfil libera f8 para el enroque desde una casilla resguardada.}
            5.O-O {Ponés al rey a cubierto y acercás la torre al centro.} O-O {El rey negro también se pone a cubierto.}
            6.Re1 {La torre de f1 se coloca detrás de tu peón de e4.} d6 {El peón protege e5 y abre paso al alfil de c8.}
            7.c3 {Preparás d4 y guardás una retirada en c2 para el alfil de c4.} a6 {Las negras sostienen el avance b5.}
            8.a4 {Disputás b5 y dejás libre a2 para tu alfil.} h6 {El peón negro le quita g5 a tus piezas.}
            9.Nbd2 {El caballo de b1 sale por d2 y puede maniobrar hacia f1 y g3.}`,
        },
        {
          id: 'dc-d5',
          nombre: '4.d3 d5?!',
          pgn: `${DOS_CABALLOS} d5 {El peón de d5 ataca tu alfil de c4 y desafía el centro blanco.}
            5.exd5 {Eliminás el peón que atacaba tu alfil.} Nxd5 {El caballo de f6 recupera en d5 y deja el peón de e5 frente a la columna abierta.}
            6.O-O {El rey sale del centro y la torre queda lista para ir a e1.} Be7 {Las negras despejan f8 para enrocar.}
            7.Re1 {La torre carga contra e5 mientras el rey negro sigue en esa columna.} O-O {El rey sale de la columna, pero la presión sobre e5 continúa.}
            8.Nxe5 {Tu caballo toma el peón. Si el caballo negro captura en e5, podés responder con la torre.}
            Nxe5 {El caballo de c6 captura al tuyo y queda en la columna de la torre blanca.}
            9.Rxe5 {Recuperás el caballo. Tu torre de e5 y tu alfil de c4 apuntan al caballo de d5.}
            c6 {El peón de c6 refuerza el caballo de d5.} 10.Nd2 {Desarrollás tu último caballo y conservás el peón ganado.}`,
        },
        {
          id: 'dc-h6',
          nombre: '4.d3 h6',
          pgn: `${DOS_CABALLOS} h6 {El peón cubre g5, pero las negras posponen la salida del alfil de f8.}
            5.O-O {Aprovechás el tiempo para poner a salvo tu rey.} d6 {Las negras afianzan su peón de e5.}
            6.c3 {Preparás la ruptura d4 y le das al alfil la opción de volver a c2.}
            g6 {El peón abre g7 para el alfil de f8.} 7.Re1 {Sumás la torre a la defensa de e4.}
            Bg7 {El alfil entra por g7 y su salida permite el enroque.}
            8.h3 {El peón cubre g4 para que tu caballo de f3 conserve su libertad.}
            O-O {Las negras reúnen al rey con los peones de su flanco.}
            9.Nbd2 {Desarrollás el caballo de b1 sin bloquear tu peón de c3.}`,
        },
      ],
    },
    {
      id: 'raras-3',
      nombre: 'Otras terceras jugadas',
      intro: 'Respuestas menos comunes al 3.Bc4. Cada una tiene un antídoto simple.',
      lineas: [
        {
          id: 'blackburne',
          nombre: '3...Nd4 (trampa de Blackburne)',
          etiqueta: 'trampa',
          pgn: `${ITALIANA} Nd4 {El caballo negro apunta a f3. Si te tentás con [Nxe5], la dama puede salir a g5 y atacar g2.}
            4.Nxd4 {Tu caballo de f3 elimina de inmediato el caballo avanzado.}
            exd4 {El peón de e5 recupera el caballo y queda adelantado en d4, al alcance de tu peón de c2.}
            5.c3 {Atacás el peón de d4 y preparás el desarrollo de tu caballo si las negras cambian peones.}
            Nf6 {El nuevo caballo ataca e4.} 6.d3 {Defendés e4 y habilitás la diagonal de tu alfil de c1.}
            dxc3 {El peón negro captura en c3 y queda al alcance de tu caballo de b1.}
            7.Nxc3 {Recuperás el peón y desarrollás el caballo en la misma jugada.}`,
        },
        {
          id: 'hungara',
          nombre: '3...Be7 (Defensa Húngara)',
          pgn: `${ITALIANA} Be7 {El alfil deja libre f8 sin ejercer presión inmediata sobre tu centro.}
            4.d4 {Ocupás d4 y atacás el peón de e5.} d6 {Las negras sostienen e5 con otro peón.}
            5.d5 {El peón blanco gana espacio y ataca al caballo de c6.} Nb8 {El caballo vuelve a b8 para salir del ataque.}
            6.Bd3 {El alfil protege e4 y deja libre c4 para tu peón.} Nf6 {Las negras desarrollan un caballo y atacan e4.}
            7.c4 {El peón de c4 sostiene tu peón avanzado de d5.} O-O {El rey negro se aparta del centro cerrado.}
            8.Nc3 {El caballo de b1 entra en juego y refuerza tanto d5 como e4.}`,
        },
        {
          id: 'philidor-3',
          nombre: '3...d6',
          pgn: `${ITALIANA} d6 {El peón sostiene e5 y ocupa la diagonal del alfil de f8 hacia c5.}
            4.c3 {Preparás d4 para disputar el centro.} Nf6 {El caballo de g8 ataca el peón de e4.}
            5.d3 {Sostenés e4 antes de seguir con el desarrollo.} Be7 {El alfil negro deja disponible el enroque.}
            6.O-O {Llevás el rey a g1 y traés la torre hacia el centro.} O-O {Las negras también completan el enroque.}
            7.Re1 {La torre refuerza e4 y deja f1 disponible para una futura maniobra de caballo.}`,
        },
        {
          id: 'rousseau',
          nombre: '3...f5?! (Gambito Rousseau)',
          pgn: `${ITALIANA} f5 {El peón negro desafía e4 y deja libre f7 en la diagonal de tu alfil de c4.}
            4.d3 {Sostenés e4 con otro peón.} Nf6 {El caballo agrega presión sobre e4.}
            5.O-O {Tu rey se aparta de la columna e antes de que se abra el centro.} Bc5 {El alfil negro apunta a f2.}
            6.Nc3 {Desarrollás el caballo hacia el centro y sumás un defensor de e4.}
            d6 {El peón refuerza e5 y abre la diagonal del alfil de c8.}
            7.Bg5 {Tu alfil clava el caballo de f6 contra la dama de d8.}
            f4 {Las negras avanzan en el flanco de rey, pero su caballo de f6 sigue clavado.}
            8.Nd5 {Tu caballo salta desde c3 y se suma al ataque sobre f6. [%cal Gd5f6,Gg5f6]}`,
        },
      ],
    },
    {
      id: 'sin-nc6',
      nombre: 'Si las negras no juegan 2...Nc6',
      intro: 'Petrov, Philidor, gambitos raros y la dama temprano. Planes claros contra cada uno.',
      lineas: [
        {
          id: 'petrov',
          nombre: 'Petrov 2...Nf6',
          etiqueta: 'clave',
          pgn: `${PETROV} d6 {El peón de d6 ataca tu caballo de e5 y gana tiempo para recuperar en e4.}
            4.Nf3 {El caballo regresa a f3, desde donde ayuda a controlar d4 y e5.}
            Nxe4 {El caballo negro captura el peón y restablece la igualdad de material.}
            5.d4 {Ocupás el centro y abrís la diagonal del alfil de c1.} d5 {El peón negro defiende al caballo de e4.}
            6.Bd3 {El alfil sale de f1 atacando al caballo de e4.} Nc6 {Las negras desarrollan otra pieza y aumentan la presión sobre d4.}
            7.O-O {El rey queda a salvo y la torre disponible para disputar la columna e.} Be7 {Las negras preparan el enroque.}
            8.c4 {Desafiás al peón de d5 que sostiene el caballo.} Nf6 {El caballo avanzado vuelve hacia su rey.}
            9.Nc3 {Desarrollás tu caballo y volvés a presionar d5.}`,
        },
        {
          id: 'petrov-copia',
          nombre: 'Petrov 3...Nxe4? (castigo)',
          etiqueta: 'trampa',
          pgn: `${PETROV} Nxe4? {Las negras recuperan enseguida, con ambos caballos en la columna de los reyes.}
            4.Qe2 {La dama ataca el caballo de e4. Si vuelve a f6, [Nc6+] descubre jaque de dama y amenaza la dama de d8.}
            Qe7 {La dama negra se interpone en la columna e y apunta a tu caballo de e5.}
            5.Qxe4 {Capturás el caballo negro y tu dama sigue protegiendo al de e5.}
            d6 {El peón ataca a tu caballo.} 6.d4 {Añadís un defensor en e5 y abrís la diagonal de tu alfil de c1.}
            dxe5 {El peón negro captura el caballo en e5.} 7.dxe5 {Tu peón de d4 recaptura. Terminás la secuencia con un peón de más.}`,
        },
        {
          id: 'philidor',
          nombre: 'Philidor 2...d6',
          pgn: `${PEON_REY} d6 {En la Philidor las negras defienden e5 con un peón.}
            3.d4 {Tu peón ataca de inmediato el centro negro.} exd4 {Las negras cambian su peón de e5 por el tuyo de d4.}
            4.Nxd4 {Recuperás el peón y centralizás el caballo.} Nf6 {El caballo negro amenaza tu peón de e4.}
            5.Nc3 {Desarrollás el otro caballo y defendés e4.} Be7 {Las negras despejan la casilla de paso para su rey.}
            6.Bc4 {Tu alfil sale con presión sobre f7 y deja listo el enroque.}
            O-O {El rey negro enroca y la torre queda en f8 defendiendo f7.}
            7.O-O {Completás el desarrollo del flanco de rey con ambos caballos ya activos.}`,
        },
        {
          id: 'leton',
          nombre: 'Gambito Letón 2...f5?',
          pgn: `${PEON_REY} f5? {El peón de f5 ataca e4, pero las negras dejan a su rey con menos cobertura.}
            3.Nxe5 {Tomás el peón de e5 y situás el caballo en el centro.} Qf6 {La dama sale temprano y ataca tu caballo de e5.}
            4.d4 {El peón de d4 defiende al caballo y abre la diagonal del alfil de c1.}
            d6 {El peón amenaza capturar tu caballo en e5.} 5.Nc4 {Retirás el caballo a c4, desde donde ataca d6.}
            fxe4 {El peón negro captura en e4.} 6.Nc3 {Sacás el otro caballo con una amenaza sobre el peón de e4.}`,
        },
        {
          id: 'elefante',
          nombre: 'Gambito Elefante 2...d5?!',
          pgn: `${PEON_REY} d5?! {Las negras ofrecen su peón de d5 para abrir el centro.}
            3.exd5 {Tomás el peón en d5.} e4 {El peón negro gana espacio y ataca a tu caballo de f3.}
            4.Qe2 {Clavás el peón de e4 contra su rey. Si capturara tu caballo en f3, dejaría a su rey en jaque.}
            Nf6 {El caballo negro refuerza e4.} 5.d3 {Sumás un ataque de peón sobre e4.}
            Qxd5 {La dama negra recupera el peón de d5 y defiende e4 por la diagonal.}
            6.Nbd2 {Desarrollás el caballo de b1 con otra amenaza sobre e4.}
            Nc6 {Las negras desarrollan el caballo de b8.} 7.dxe4 {Capturás el peón avanzado y conservás un peón de ventaja.}`,
        },
        {
          id: 'dama-f6',
          nombre: '2...Qf6?!',
          pgn: `${PEON_REY} Qf6?! {La dama protege e5, pero ocupa la casilla natural del caballo de g8.}
            3.Nc3 {Desarrollás tu caballo y amenazás saltar a d5 atacando a la dama.}
            c6 {El peón controla d5 para impedir ese salto.} 4.d4 {Abrís el centro con dos caballos ya en juego.}
            exd4 {El peón negro captura en d4. Podés intercalar una amenaza a la dama antes de recuperarlo.}
            5.Bg5 {Sacás el alfil con una amenaza sobre la dama de f6.} Qd6 {La dama tiene que abandonar f6 y queda delante de su peón de d7.}
            6.Nxd4 {Recuperás el peón con el caballo de f3 y mantenés la ventaja de desarrollo.}`,
        },
      ],
    },
  ],
};
