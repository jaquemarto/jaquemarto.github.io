import { curso, capitulo } from './crear';

export const repertoriosBlancas = [
  curso('white', 'escocesa', 'Apertura Escocesa', 'inicial',
    'Abrí el centro con 3.d4 y aprovechá las líneas abiertas para desarrollar con tiempo.',
    ['Después de intercambiar en d4, el caballo queda expuesto a ataques. Anticipá de dónde viene cada amenaza.',
     'La actividad de piezas pesa más que conservar el peón central cuando se abren columnas.'], [
    capitulo('clasica', 'Contra el alfil en c5', 'El alfil apunta al caballo en d4. Podés cambiarlo por el caballo de c6 y montar un centro de peones.', [
      ['Variante clásica', 'e4 e5 Nf3 Nc6 d4 {Abrimos el centro antes de sacar el alfil.} exd4 Nxd4 Bc5 Nxc6 {Cambiamos antes de que aumente la presión sobre d4.} Qf6 {La dama y el alfil amenazan mate en f2.} Qd2 bxc6 Nc3 {Defendemos e4 y preparamos el desarrollo del alfil de f1.}'],

      ['Variante clásica con ...dxc6', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2 dxc6 Nc3 {Sostenemos e4. Como el peón de d7 salió de la columna d, las negras pueden desarrollar el alfil de c8 sin mover otro peón.} Be6 Na4 {Atacamos al alfil de c5, una de las dos piezas negras que presionan f2.}'],
    ]),
    capitulo('mieses', 'Contra el caballo en f6', 'El objetivo negro es el peón de e4. Ganá espacio con e5 cuando el caballo se comprometa en f6.', [
      ['Variante Mieses', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 {El peón avanza con ataque al caballo.} Qe7 {La clavada impide que e5 capture en f6.} Qe2 Nd5 c4 {Ganamos un tiempo sobre el caballo y espacio en el flanco de dama.}'],
      ['Salida temprana del alfil', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+ {El jaque busca cambiar el orden de desarrollo.} c3 {Tapamos y atacamos el alfil a la vez.} Bc5 Be3 {Desarrollamos mientras reforzamos d4.}'],
    ]),
  ]),
  curso('white', 'gambito-dama-blancas', 'Gambito de Dama', 'intermedio',
    'Usá 2.c4 para presionar d5 y aprendé a recuperar el peón cuando lo acepten.',
    ['En las líneas cerradas, desarrollá el caballo a c3 para sumar presión sobre d5.',
     'En la variante del cambio, el avance b4–b5 puede debilitar c6 si la estructura se mantiene.'], [
    capitulo('cambio', 'Gambito rehusado', 'Cambiamos en d5 para fijar la estructura y sacar el alfil de c1 antes de e3.', [
      ['Estructura Carlsbad', 'd4 d5 c4 {Desafiamos d5 desde un costado.} e6 Nc3 Nf6 cxd5 exd5 Bg5 {Clavamos el caballo contra la dama.} c6 e3 Be7 Bd3 {El alfil apunta a h7 y permite desarrollar el caballo de g1.}'],
    ]),
    capitulo('abierto', 'Aceptado y Eslava', 'Mirá quién sostiene c4 y elegí el desarrollo en función de eso.', [
      ['Gambito aceptado', 'd4 d5 c4 dxc4 Nf3 {Controlamos e5 antes de recuperar en c4.} Nf6 e3 e6 Bxc4 {Recuperamos desarrollando el alfil.} c5 O-O {Enrocamos antes de decidir qué hacer con la tensión en d4.}'],
      ['Eslava con ...Bf5', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 {Frenamos ...b5, que sostendría c4.} Bf5 e3 e6 Bxc4 {La recuperación deja el alfil activo y prepara el enroque.}'],
      ['Aceptado con ...Bg4', 'd4 d5 c4 dxc4 Nf3 Nf6 e3 Bg4 {El alfil fija el caballo contra la dama.} Bxc4 {La prioridad sigue siendo recuperar c4.} e6 O-O {El rey está seguro y podemos preparar Nc3 para disputar e4.}'],
    ]),
  ]),
  curso('white', 'catalana', 'Apertura Catalana', 'avanzado',
    'Combiná d4 y c4 con el fianchetto para jugar sobre la diagonal larga.',
    ['El alfil de g2 se activa cuando se abre la diagonal hasta b7.',
     'Cuando las negras toman en c4, prepará la recuperación con dama o caballo según la posición.'], [
    capitulo('abierta', 'Catalana abierta', 'Tras ...dxc4 las negras ceden presión sobre el centro a cambio de un peón temporal.', [
      ['Recuperación con dama', 'd4 Nf6 c4 e6 g3 {Preparamos Bg2 para presionar la diagonal larga.} d5 Bg2 dxc4 Nf3 Be7 O-O {Ponemos el rey a salvo antes de recuperar.} O-O Qc2 {La dama apunta a c4 y conecta con la ruptura e4.} a6 Qxc4 {Recuperamos antes de que ...b5 consolide el peón.}'],

      ['Abierta con ...Bd7 y ...Bc6', 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 Bd7 {El alfil negro busca c6 para oponerse al nuestro.} Qxc4 Bc6 Nc3 {El caballo defiende e4 y suma presión sobre d5.}'],
    ]),
    capitulo('cerrada', 'Catalana cerrada', 'Las negras conservan d5. La ruptura cxd5 o e4 depende de cómo terminen de desarrollar.', [
      ['Fianchetto contra ...c6', 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 {Defendemos c4 y preparamos e4.} Nbd7 Nbd2 {Desde d2, el caballo sostiene e4 sin bloquear la columna c.}'],
      ['Desarrollo negro con ...b6', 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O b6 {El rival quiere instalar el alfil en b7.} cxd5 {Aclaramos la tensión antes de que llegue ese alfil.} exd5 Nc3 {Atacamos d5 y controlamos e4.}'],
    ]),
  ]),
  curso('white', 'inglesa', 'Apertura Inglesa', 'intermedio',
    'Empezá con 1.c4 y adaptá tu centro a ...e5, ...c5 o al desarrollo por fianchetto.',
    ['El peón de c4 controla d5 y deja disponible el peón d para una ruptura posterior.',
     'Con alfil en g2 y caballo en c3, podés aumentar la presión sobre d5 sin fijar aún el centro.'], [
    capitulo('e5', 'Siciliana invertida', 'Contra ...e5, las blancas tienen el esquema siciliano con un tiempo adicional.', [
      ['Fianchetto contra ...Nc6', 'c4 e5 Nc3 Nc6 g3 {Preparamos Bg2 para aumentar el control de d5.} g6 Bg2 Bg7 d3 {Liberamos el alfil de c1 y controlamos e4.} d6 e4 {Cerramos con un centro firme y dejamos abierta la expansión con f4.}'],
    ]),
    capitulo('simetrica', 'Simétrica y fianchetto', 'Elegí si querés golpear con d4 pronto o desarrollar manteniendo la tensión.', [
      ['Ruptura temprana en d4', 'c4 c5 Nf3 Nf6 d4 {Rompemos la simetría aprovechando el caballo desarrollado.} cxd4 Nxd4 e6 Nc3 {Sumamos control de d5 y dejamos e4 disponible.}'],
      ['Contra esquema de India de Rey', 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nf3 {Desarrollamos sin comprometernos aún con d4.} d6 O-O e5 d3 {Controlamos e4 y dejamos que el alfil de c1 salga.}'],
      ['Simétrica contra ...Nc6', 'c4 c5 Nf3 Nc6 d4 {Si las negras toman, el caballo se instala en d4.} cxd4 Nxd4 g6 Nc3 {Apoyamos el centro antes de que el alfil negro aparezca en g7.} Bg7 Nc2 {Retiramos el caballo bajo presión y dejamos la dama libre para apoyar el centro.}'],
    ]),
  ]),
  curso('white', 'vienesa', 'Apertura Vienesa', 'intermedio',
    'Con 2.Nc3, sostené e4 y decidí cuándo abrir el juego con f4.',
    ['Contra ...Nf6 y ...d5, fxe5 gana tiempo antes de que el centro se abra.',
     'En las variantes tranquilas, desarrollá el alfil a c4 y vigilá los golpes contra e4.'], [
    capitulo('gambito', 'Gambito Vienés', 'En estas líneas, el rey tarda en enrocar. Calculá los jaques antes de atacar.', [
      ['Ruptura central ...d5', 'e4 e5 Nc3 Nf6 f4 {Buscamos abrir la columna f.} d5 fxe5 {Ganamos un tiempo atacando el caballo de f6.} Ne4 Nf3 {Defendemos el peón adelantado y preparamos el desarrollo del alfil.}'],

      ['Gambito con ...Nxc3', 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Ne4 Nf3 Nxc3 bxc3 {El peón de b2 recupera y pasa a sostener d4.} Be7 d4 {Armamos el centro y liberamos el alfil de c1, con la columna b semiabierta.}'],
    ]),
    capitulo('tranquila', 'Contra 2...Nc6', 'Con los dos caballos de dama en juego, Bc4 apunta a f7 y prepara el enroque.', [
      ['Con ...Nf6', 'e4 e5 Nc3 Nc6 Bc4 Nf6 d3 {Sostenemos e4 y liberamos el alfil de c1.} Bc5 Nf3 {Camino al enroque corto, con f7 bajo presión.}'],
      ['Con ...Bc5 primero', 'e4 e5 Nc3 Nc6 Bc4 Bc5 d3 Nf6 Nf3 {Llegamos a la misma posición por otro orden.} d6 O-O {El centro está sujeto y el rey ya puede quedar a salvo.}'],
    ]),
  ]),
];
