// Temas tácticos (los mismos ids que usa Lichess) con nombre y explicación en castellano.
export interface Tema {
  id: string;
  nombre: string;
  grupo: 'Motivos' | 'Mates' | 'Fases' | 'Largo' | 'Avanzados' | 'Finales';
  explicacion: string;
}

export const TEMAS: Tema[] = [
  { id: 'hangingPiece', nombre: 'Pieza colgada', grupo: 'Motivos', explicacion: 'Una pieza sin defensa (o mal defendida) que se puede comer gratis.' },
  { id: 'fork', nombre: 'Horquilla (ataque doble)', grupo: 'Motivos', explicacion: 'Una pieza ataca dos o más piezas rivales a la vez; el rival solo puede salvar una.' },
  { id: 'pin', nombre: 'Clavada', grupo: 'Motivos', explicacion: 'Una pieza no puede (o no le conviene) moverse porque detrás hay algo más valioso.' },
  { id: 'skewer', nombre: 'Enfilada (pincho)', grupo: 'Motivos', explicacion: 'Como la clavada pero al revés: atacás la pieza valiosa, se corre y comés la de atrás.' },
  { id: 'discoveredAttack', nombre: 'Ataque descubierto', grupo: 'Motivos', explicacion: 'Movés una pieza y destapás el ataque de otra que estaba detrás.' },
  { id: 'doubleCheck', nombre: 'Jaque doble', grupo: 'Motivos', explicacion: 'Dos piezas dan jaque a la vez: la única defensa es mover el rey.' },
  { id: 'trappedPiece', nombre: 'Pieza atrapada', grupo: 'Motivos', explicacion: 'Una pieza sin casillas seguras a las que escapar.' },
  { id: 'capturingDefender', nombre: 'Eliminar al defensor', grupo: 'Motivos', explicacion: 'Comés la pieza que defiende algo importante y después ganás lo que defendía.' },
  { id: 'sacrifice', nombre: 'Sacrificio', grupo: 'Motivos', explicacion: 'Entregás material a propósito para conseguir algo mejor (mate, más material).' },
  { id: 'deflection', nombre: 'Desviación', grupo: 'Motivos', explicacion: 'Obligás a una pieza defensora a irse de donde estaba cumpliendo su función.' },
  { id: 'attraction', nombre: 'Atracción', grupo: 'Motivos', explicacion: 'Obligás a una pieza rival (casi siempre el rey) a ir a una casilla mala.' },
  { id: 'promotion', nombre: 'Coronación', grupo: 'Motivos', explicacion: 'Llevar un peón a la última fila para convertirlo en dama.' },
  { id: 'advancedPawn', nombre: 'Peón avanzado', grupo: 'Motivos', explicacion: 'Un peón muy cerca de coronar que el rival tiene que vigilar.' },
  { id: 'exposedKing', nombre: 'Rey expuesto', grupo: 'Motivos', explicacion: 'Atacar a un rey sin la protección de sus peones.' },
  { id: 'kingsideAttack', nombre: 'Ataque en el flanco de rey', grupo: 'Motivos', explicacion: 'Atacar al rey enrocado corto.' },
  { id: 'queensideAttack', nombre: 'Ataque en el flanco de dama', grupo: 'Motivos', explicacion: 'Atacar al rey enrocado largo.' },
  { id: 'attackingF2F7', nombre: 'Ataque a f2 / f7', grupo: 'Motivos', explicacion: 'La casilla más débil al comienzo: solo la defiende el rey.' },
  { id: 'mateIn1', nombre: 'Mate en 1', grupo: 'Mates', explicacion: 'Encontrá la jugada que da jaque mate.' },
  { id: 'mateIn2', nombre: 'Mate en 2', grupo: 'Mates', explicacion: 'Mate en dos jugadas, contra cualquier defensa.' },
  { id: 'mateIn3', nombre: 'Mate en 3', grupo: 'Mates', explicacion: 'Mate en tres jugadas.' },
  { id: 'mateIn4', nombre: 'Mate en 4', grupo: 'Mates', explicacion: 'Mate en cuatro jugadas.' },
  { id: 'mateIn5', nombre: 'Mate en 5 o más', grupo: 'Mates', explicacion: 'Mates largos: cálculo puro.' },
  { id: 'backRankMate', nombre: 'Mate del pasillo', grupo: 'Mates', explicacion: 'Mate en la última fila: el rey está encerrado por sus propios peones.' },
  { id: 'smotheredMate', nombre: 'Mate ahogado (de la coz)', grupo: 'Mates', explicacion: 'Un caballo da mate a un rey rodeado por sus propias piezas.' },
  { id: 'anastasiaMate', nombre: 'Mate de Anastasia', grupo: 'Mates', explicacion: 'Caballo y torre (o dama) atrapan al rey contra el borde.' },
  { id: 'arabianMate', nombre: 'Mate árabe', grupo: 'Mates', explicacion: 'Torre y caballo contra el rey en la esquina.' },
  { id: 'bodenMate', nombre: 'Mate de Boden', grupo: 'Mates', explicacion: 'Dos alfiles en diagonales cruzadas contra el rey enrocado largo.' },
  { id: 'doubleBishopMate', nombre: 'Mate con dos alfiles', grupo: 'Mates', explicacion: 'Dos alfiles en diagonales paralelas dan mate.' },
  { id: 'dovetailMate', nombre: 'Mate de la cola de golondrina', grupo: 'Mates', explicacion: 'La dama da mate pegada al rey, que tiene sus vías bloqueadas por piezas propias.' },
  { id: 'hookMate', nombre: 'Mate del gancho', grupo: 'Mates', explicacion: 'Torre, caballo y peón se combinan para dar mate.' },
  { id: 'killBoxMate', nombre: 'Mate de la caja', grupo: 'Mates', explicacion: 'Torre y dama encierran al rey en una caja.' },
  { id: 'vukovicMate', nombre: 'Mate de Vuković', grupo: 'Mates', explicacion: 'Torre y caballo dan mate con el rey en el borde.' },
  { id: 'opening', nombre: 'Apertura', grupo: 'Fases', explicacion: 'Táctica en las primeras jugadas.' },
  { id: 'middlegame', nombre: 'Medio juego', grupo: 'Fases', explicacion: 'Táctica con muchas piezas en el tablero.' },
  { id: 'endgame', nombre: 'Final', grupo: 'Fases', explicacion: 'Táctica con pocas piezas.' },
  { id: 'oneMove', nombre: 'Una jugada', grupo: 'Largo', explicacion: 'Se resuelve en una sola jugada.' },
  { id: 'short', nombre: 'Corto (2 jugadas)', grupo: 'Largo', explicacion: 'Dos jugadas tuyas.' },
  { id: 'long', nombre: 'Largo (3 jugadas)', grupo: 'Largo', explicacion: 'Tres jugadas tuyas: hay que calcular.' },
  { id: 'veryLong', nombre: 'Muy largo (4+)', grupo: 'Largo', explicacion: 'Cuatro jugadas o más.' },
  { id: 'clearance', nombre: 'Despeje', grupo: 'Avanzados', explicacion: 'Mover (a veces sacrificar) una pieza para liberar una casilla, fila o diagonal.' },
  { id: 'interference', nombre: 'Interferencia', grupo: 'Avanzados', explicacion: 'Meter una pieza en medio de dos piezas rivales que se defendían.' },
  { id: 'intermezzo', nombre: 'Jugada intermedia', grupo: 'Avanzados', explicacion: 'En vez de la jugada "obvia" (recapturar), primero una amenaza más fuerte.' },
  { id: 'xRayAttack', nombre: 'Rayos X', grupo: 'Avanzados', explicacion: 'Una pieza ataca o defiende "a través" de otra.' },
  { id: 'zugzwang', nombre: 'Zugzwang', grupo: 'Avanzados', explicacion: 'El rival está obligado a mover y cualquier jugada lo empeora.' },
  { id: 'quietMove', nombre: 'Jugada tranquila', grupo: 'Avanzados', explicacion: 'La clave no es un jaque ni una captura: es una jugada silenciosa.' },
  { id: 'defensiveMove', nombre: 'Jugada defensiva', grupo: 'Avanzados', explicacion: 'Encontrá la única defensa que evita perder.' },
  { id: 'equality', nombre: 'Salvar la partida', grupo: 'Avanzados', explicacion: 'Estás peor: buscá la jugada que empata.' },
  { id: 'underPromotion', nombre: 'Subcoronación', grupo: 'Avanzados', explicacion: 'Coronar en caballo, torre o alfil en vez de dama.' },
  { id: 'enPassant', nombre: 'Captura al paso', grupo: 'Avanzados', explicacion: 'La regla especial del peón.' },
  { id: 'castling', nombre: 'Enroque', grupo: 'Avanzados', explicacion: 'El enroque es la solución.' },
  { id: 'pawnEndgame', nombre: 'Final de peones', grupo: 'Finales', explicacion: 'Solo reyes y peones.' },
  { id: 'rookEndgame', nombre: 'Final de torres', grupo: 'Finales', explicacion: 'Torres y peones.' },
  { id: 'queenEndgame', nombre: 'Final de damas', grupo: 'Finales', explicacion: 'Damas y peones.' },
  { id: 'bishopEndgame', nombre: 'Final de alfiles', grupo: 'Finales', explicacion: 'Alfiles y peones.' },
  { id: 'knightEndgame', nombre: 'Final de caballos', grupo: 'Finales', explicacion: 'Caballos y peones.' },
  { id: 'queenRookEndgame', nombre: 'Final de dama y torre', grupo: 'Finales', explicacion: 'Damas, torres y peones.' },
];

export const NOMBRE_TEMA: Record<string, string> = Object.fromEntries(TEMAS.map((t) => [t.id, t.nombre]));
NOMBRE_TEMA.mate = 'Mate';
NOMBRE_TEMA.advantage = 'Ventaja';
NOMBRE_TEMA.crushing = 'Ventaja decisiva';
