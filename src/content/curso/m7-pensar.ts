// Módulo 7 — Cómo pensar y cómo mejorar: el método, no solo el conocimiento.
import type { Modulo } from '../tipos';

export const pensar: Modulo = {
  id: 'm7',
  titulo: '7. Cómo pensar y cómo mejorar',
  descripcion: 'La rutina de cada jugada, cómo usar el reloj, cómo analizar tus partidas y cómo entrenar para subir de rating.',
  nivel: 'Todos los niveles',
  lecciones: [
    {
      id: 'rutina',
      titulo: 'La rutina de cada jugada',
      resumen: 'El proceso de pensamiento que evita la mayoría de los errores.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Los jugadores fuertes no "ven más": **revisan de forma ordenada**. Antes de cada jugada:\n\n- **1. ¿Qué hizo el rival?** ¿Qué ataca su última jugada? ¿Qué amenaza ahora? (Imaginá que le toca mover de nuevo: ¿qué haría?)\n- **2. Jaques, capturas y amenazas** Todo lo forzado que tenés vos. ¿Hay táctica?\n- **3. Si no hay nada concreto** Armá un plan: mejorá tu peor pieza o apuntá a una debilidad.\n- **4. Elegí 2 o 3 candidatas** Compará esas jugadas entre sí antes de decidir.\n- **5. Control final (antes de soltar la pieza)** Después de mi jugada, ¿qué jaques, capturas y amenazas tiene el rival? ¿Dejo algo colgado?\n\nEl paso 5 solo, hecho siempre, vale cientos de puntos de rating.',
        },
        {
          tipo: 'pregunta',
          texto: 'Encontraste una jugada que gana un peón. ¿Qué hacés antes de jugarla?',
          opciones: ['La juego ya, antes de que se me olvide', 'Reviso qué jaques, capturas y amenazas tiene el rival después', 'Busco si hay algo que gane más'],
          correcta: 1,
          explicacion: 'La tercera opción también es buena idea ("si ves una buena jugada, buscá una mejor"), pero el control de seguridad es obligatorio.',
        },
      ],
    },
    {
      id: 'reloj',
      titulo: 'El reloj y los ritmos de juego',
      resumen: 'Qué ritmo jugar para aprender y cómo repartir el tiempo.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            '**Para mejorar, jugá partidas lentas**: 15+10, 30+0 o más. En bala y blitz se repiten errores sin tiempo para pensar; está bien para divertirse, pero el aprendizaje está en las partidas lentas.\n\nCómo repartir el tiempo:\n\n- **Apertura**: rápido si la conocés.\n- **Momentos críticos** (cambios grandes, sacrificios, el rival amenaza algo, pasar a un final): ahí invertí tiempo.\n- **Jugadas obvias** (recapturas forzadas): rápido.\n- Nunca te quedes sin tiempo con la posición ganada: si tenés menos de 2 minutos, simplificá.',
        },
        {
          tipo: 'pregunta',
          texto: 'Querés subir tu rating de rápidas en chess.com. ¿Qué ritmo te conviene jugar más?',
          opciones: ['Bala (1 minuto)', 'Rápidas lentas (15+10 o 30+0)', 'Blitz (3 minutos)'],
          correcta: 1,
          explicacion: 'Con tiempo podés aplicar la rutina en cada jugada, y después analizar partidas de calidad.',
        },
      ],
    },
    {
      id: 'analizar',
      titulo: 'Cómo analizar tus partidas',
      resumen: 'Donde está la mitad del aprendizaje.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Después de cada partida lenta (ganada o perdida):\n\n- **1. Primero sin motor** (5 minutos): ¿dónde cambió la partida? ¿Qué pensabas en ese momento?\n- **2. Después con el motor** (sección Análisis): mirá los **??** y **?**. Para cada error, preguntate *por qué* no lo viste: ¿no miraste la amenaza del rival? ¿calculaste mal? ¿no conocías la idea?\n- **3. La apertura**: ¿hasta dónde la jugaste bien? Si te sacaron de tu repertorio, agregá esa línea.\n- **4. Una lección por partida**: escribila en una frase ("dejé el alfil colgado después de enrocar"). Los errores que se repiten son tu plan de estudio.\n\nLa app tiene **"Aprender de tus errores"**: te vuelve a poner las posiciones donde te equivocaste para que encuentres la buena.',
        },
      ],
    },
    {
      id: 'entrenar',
      titulo: 'Cómo entrenar para subir de rating',
      resumen: 'Qué hacer cada día y qué esperar.',
      pasos: [
        {
          tipo: 'texto',
          texto:
            'Una rutina diaria de **60–90 minutos** que funciona:\n\n- **20–30 min de táctica** (puzzles). Es lo que más rinde hasta 1600–1800.\n- **10–15 min de aperturas**: repasar tu repertorio (la app te dice qué toca hoy) y aprender 2–3 líneas nuevas.\n- **10 min de finales**: una lección o un ejercicio contra el motor.\n- **1 partida lenta** (en chess.com o acá) **y analizarla**.\n- Una lección del curso cuando la tengas.\n\n**Constancia > intensidad**: 1 hora por día le gana a 7 horas el domingo.',
        },
        {
          tipo: 'texto',
          titulo: 'Cómo medir tu progreso',
          texto:
            'El progreso no es lineal: hay semanas en las que parece que no avanzás y de golpe todo encaja. Para saber si vas bien, mirá **cómo jugás**, no solo el número:\n\n- **Al principio**: conocés bien las reglas, das mates básicos y dejás de colgar piezas.\n- **Después**: ves las tácticas simples (dobles, clavadas, descubiertos) en tus partidas y tenés un repertorio corto que entendés.\n- **Más adelante**: armás planes, convertís finales ganados y aprendés de cada derrota.\n\nLo que sí está en tus manos: entrenar bien cada día. El rating llega solo.',
        },
        {
          tipo: 'pregunta',
          texto: '¿Qué actividad suele dar más puntos de rating por hora de estudio por debajo de 1600?',
          opciones: ['Memorizar 20 jugadas de la Najdorf', 'Táctica (puzzles) y analizar los propios errores', 'Leer biografías de campeones'],
          correcta: 1,
          explicacion: 'Las partidas se deciden por errores tácticos. Las aperturas profundas recién pagan a niveles altos.',
        },
      ],
    },
  ],
};
