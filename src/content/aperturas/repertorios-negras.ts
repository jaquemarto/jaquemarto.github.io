import { curso, capitulo } from './crear';

export const repertoriosNegras = [
  curso('black', 'francesa-negras', 'Defensa Francesa', 'intermedio',
    'Contra 1.e4, armá el centro con ...e6 y ...d5 y aprendé a atacar la base de la cadena blanca.',
    ['Con el centro cerrado, ...c5 golpea en d4 y ...f6 puede atacar e5.',
     'En la variante del Cambio, la columna e abierta vuelve más importante el desarrollo que las maniobras de peones.'], [
    capitulo('cerrada', 'Avance y caballo en c3', 'Cuando e5 fija el centro, ...c5 gana importancia y el alfil de c8 necesita una ruta.', [
      ['Avance con presión sobre d4', 'e4 e6 d4 d5 e5 c5 {Atacamos d4, base de la cadena.} c3 Nc6 Nf3 Qb6 {La dama refuerza la presión sobre d4 y apunta a b2.} Be2 cxd4 cxd4 Nh6 {Preparamos ...Nf5 sin pisar el peón de f7.}'],
      ['Clásica contra la clavada', 'e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 {Desclavamos el caballo antes de que e5 lo ataque.} e5 Nfd7 Bxe7 Qxe7 {La dama recupera y deja c5 libre para la reacción contra d4.}'],

      ['Tarrasch con ...c5', 'e4 e6 d4 d5 Nd2 c5 {El caballo blanco evita la clavada en c3, así que atacamos d4 enseguida.} exd5 exd5 {Aceptamos un peón potencialmente aislado a cambio de líneas abiertas.} Ngf3 Nc6 Bb5 Bd6 {Desarrollamos hacia el flanco de rey y preparamos el enroque.}'],
    ]),
    capitulo('abierta', 'Variante del Cambio', 'La simetría deja juego de piezas en la columna e y la diagonal b8–h2.', [
      ['Desarrollo y enroque corto', 'e4 e6 d4 d5 exd5 exd5 {Abrimos la columna e y la diagonal del alfil de c8.} Bd3 Nf6 Nf3 Bd6 {Ocupamos la diagonal a h2 antes de enrocar.} O-O O-O {El siguiente paso es disputar la columna e.}'],
    ]),
  ]),
  curso('black', 'siciliana-negras', 'Defensa Siciliana Najdorf', 'avanzado',
    'Disputá d4 con ...c5 y prepará el medio juego contra el Ataque Inglés, Bg5 y la Alapin.',
    ['La columna c semiabierta da actividad a la torre y un blanco en c2.',
     '...a6 evita Nb5 y prepara ...b5. Elegí si el peón de e va a e5 o e6 según la presión blanca.'], [
    capitulo('abierta', 'Siciliana abierta', 'El intercambio en d4 da a las negras dos peones centrales y juego en el flanco de dama.', [
      ['Contra el Ataque Inglés', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 {Negamos b5 a los caballos y reservamos ...b5.} Be3 e5 {Echamos al caballo de d4. A cambio d5 queda débil.} Nb3 Be6 {Controlamos d5 y habilitamos el desarrollo del caballo de b8.}'],
      ['Contra 6.Bg5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 {Frenamos Nd5 y dejamos e7 para desclavar el caballo.} f4 Be7 Qf3 Qc7 {La dama abandona la clavada y se coloca sobre la columna c.}'],

      ['Contra el alfil en c4', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 {Cortamos la diagonal del alfil hacia f7.} Bb3 b5 {Ganamos espacio y preparamos ...Bb7 contra e4.} O-O Be7 {Nos acercamos al enroque antes de seguir avanzando peones.}'],
    ]),
    capitulo('alapin', 'Contra 2.c3', 'Las blancas quieren jugar d4 con apoyo. Atacá e4 antes de que consoliden el centro.', [
      ['Ataque al peón de e4', 'e4 c5 c3 Nf6 {Atacamos e4 para provocar su avance.} e5 Nd5 d4 cxd4 cxd4 d6 {Golpeamos la cadena antes de que se defienda con Nf3.} Nf3 Nc6 {El primer objetivo sigue siendo e5.}'],
    ]),
  ]),
  curso('black', 'abiertas-negras', 'Juegos abiertos con 1...e5', 'intermedio',
    'Una respuesta a 1.e4 con capítulos dedicados a la Italiana, la Española y la Escocesa.',
    ['Cuando la columna e se abre, cuidá al rey y comprobá si un cambio deja una pieza clavada.',
     'La tensión de e5 cambia con cada orden de jugadas. En la Española, ...a6 pregunta al alfil antes de resolverla.'], [
    capitulo('italiana', 'Contra la Italiana', 'Igualamos la presencia de los alfiles y esperamos la decisión blanca entre d3 y d4.', [
      ['Pianissimo con ...d6', 'e4 e5 Nf3 Nc6 Bc4 Bc5 {Apuntamos a f2 y peleamos por d4.} d3 Nf6 O-O d6 {Sostenemos e5 antes de que c3 y d4 abran el centro.} c3 O-O {El rey sale de la columna e y queda disponible ...Re8.}'],

      ['Italiana con c3 y d4', 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ {El jaque gana un tiempo antes de que las blancas consoliden sus dos peones centrales.} Bd2 Bxd2+ Nbxd2 d5 {Disputamos el centro antes de que el peón de e4 se afiance.}'],
    ]),
    capitulo('espanola', 'Contra la Española', 'Ganamos espacio en el flanco de dama sin abandonar la defensa de e5.', [
      ['Variante cerrada', 'e4 e5 Nf3 Nc6 Bb5 a6 {El alfil debe cambiar o retirarse.} Ba4 Nf6 O-O Be7 {Desarrollamos y evitamos abrir el centro de inmediato.} Re1 b5 Bb3 d6 {Sostenemos e5 y preparamos el enroque.}'],
    ]),
    capitulo('escocesa', 'Contra la Escocesa', 'El centro se abre pronto. Atacá e4 antes de que las blancas consoliden.', [
      ['Variante con ...Nf6', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 {Atacamos e4 con desarrollo.} Nxc6 bxc6 {Abrimos la columna b y conservamos el peón d para el centro.} e5 Qe7 {Clavamos el peón al rey y ganamos tiempo para retirar el caballo.}'],
    ]),
  ]),
  curso('black', 'gambito-dama-negras', 'Gambito de Dama Rehusado', 'intermedio',
    'Defendé d5 con ...e6 y prepará una ruptura en c5 o e5 contra el centro blanco.',
    ['...Be7 permite enrocar y quita fuerza a la clavada de Bg5.',
     'El alfil de c8 suele encontrar juego tras ...b6 o después de un intercambio central.'], [
    capitulo('ortodoxa', 'Desarrollo ortodoxo', 'Contra la clavada de Bg5, completamos el enroque y damos apoyo extra a f6.', [
      ['Con ...Nbd7', 'd4 d5 c4 e6 {Sostenemos d5 sin tomar en c4.} Nc3 Nf6 Bg5 Be7 {Desclavamos f6.} e3 O-O Nf3 Nbd7 {Damos apoyo a f6 y preparamos ...c5 si el centro lo permite.}'],
    ]),
    capitulo('cambio', 'Cambio y desarrollo del alfil', 'Con peones en c6 y d5, estudiá cómo responder al avance blanco b4–b5.', [
      ['Estructura Carlsbad', 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 {Conservamos un peón en d5 y abrimos la diagonal de c8.} Bg5 c6 {Sostenemos d5 antes de desarrollar el alfil.} e3 Be7 Bd3 Nbd7 {El caballo refuerza f6 y deja abierta la maniobra ...Nf8.}'],
      ['Contra Bf4', 'd4 d5 c4 e6 Nc3 Nf6 Bf4 Be7 e3 O-O Rc1 c5 {Buscamos actividad central antes de que las blancas presionen c7 por la columna c.}'],

      ['Contra el fianchetto catalán', 'd4 d5 c4 e6 Nc3 Nf6 g3 Be7 Bg2 O-O Nf3 dxc4 {El peón de c4 distrae a la dama de la presión central.} O-O Nc6 {Desarrollamos con idea de ...Na5 si hace falta sostener c4.}'],
    ]),
  ]),
  curso('black', 'india-rey', 'Defensa India de Rey', 'avanzado',
    'Cedé el centro al principio para desafiarlo después con ...e5 o ...c5.',
    ['En el centro cerrado, la expansión negra suele ir hacia el rey y la blanca hacia el flanco de dama.',
     'Contra f3, disputar el centro pronto puede frenar el despliegue ofensivo blanco.'], [
    capitulo('clasica', 'Clásica y fianchetto', 'El alfil en g7 justifica su posición cuando se despeja la diagonal larga.', [
      ['Centro cerrado con d5', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 {Desafiamos d4 y e4 antes de que el centro quede fijo.} O-O Nc6 d5 Ne7 {Reagrupamos el caballo y dejamos disponible la ruptura ...f5.}'],
      ['Contra el fianchetto blanco', 'd4 Nf6 c4 g6 Nc3 Bg7 g3 O-O Bg2 d6 Nf3 Nbd7 {Sostenemos el avance ...e5 y evitamos que d5 eche a este caballo.} O-O e5 {El centro queda en tensión y las piezas negras ya están listas.}'],
    ]),
    capitulo('samisch', 'Contra la Sämisch', 'El peón de f3 refuerza e4 pero retrasa al caballo de g1. Se puede atacar desde c5.', [
      ['Ruptura ...c5', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 {Desafiamos d4 en vez de esperar el ataque blanco.} d5 e6 {Abrimos otro frente contra d5 y dejamos paso al alfil de c8.}'],

      ['Ataque de los Cuatro Peones', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 {Golpeamos d4 antes de que aparezca Bd3 y el rey blanco enroque.} d5 e6 {Buscamos abrir el centro contra una formación de peones avanzada.}'],
    ]),
  ]),
  curso('black', 'nimzoindia', 'Defensa Nimzoindia', 'avanzado',
    'Clavá el caballo de c3 para disputar e4 y elegí cuándo cambiar alfil por caballo.',
    ['Tras ...Bxc3, los peones doblados blancos pueden ser un blanco, pero el rival se queda con la pareja de alfiles.',
     'Contra Qc2, las blancas preparan recuperar con dama. Jugá en el centro para aprovechar ese tiempo.'], [
    capitulo('rubinstein', 'Rubinstein con 4.e3', 'El alfil de c1 blanco queda encerrado por e3. Rompé el centro una vez que tu rey esté seguro.', [
      ['Peones doblados en c3', 'd4 Nf6 c4 e6 Nc3 Bb4 {Clavamos el caballo y reducimos su influencia sobre e4.} e3 O-O Bd3 d5 Nf3 c5 {Presionamos d4 desde dos peones.} O-O Nc6 a3 Bxc3 {Aceptamos la pareja de alfiles a cambio de alterar la estructura.}'],
    ]),
    capitulo('dama', 'Dama en c2 y ataque al alfil', 'Si las blancas recuperan con dama, ganá tiempos en el centro. Si recapturan con peón, presioná sus casillas débiles.', [
      ['Clásica 4.Qc2', 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 {Habilitamos ...Bb7 para presionar e4 a distancia.}'],
      ['Sämisch 4.a3', 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 {Atacamos d4 antes de que e4 forme un centro amplio.} e3 O-O {Aseguramos el rey y podemos seguir con ...b6 y ...Ba6.}'],

      ['Variante Leningrado con 4.Bg5', 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 {Le pedimos una decisión al alfil que clava nuestro caballo.} Bh4 c5 {Atacamos el centro antes de que e3 consolide d4.} d5 d6 {Hacemos espacio para ...Nbd7 y dejamos abierta la reacción ...exd5.}'],
    ]),
  ]),
];
