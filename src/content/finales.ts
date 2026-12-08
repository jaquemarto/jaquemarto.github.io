// Ejercicios de finales para practicar contra Stockfish (sección Finales).
// objetivo: 'mate' | 'coronar' | 'tablas' | 'ganar'. Juega el bando al que le toca mover en el FEN.
import type { EjercicioFinal } from './tipos';

export const FINALES: EjercicioFinal[] = [
  // ---- Mates básicos ----
  { id: 'kq-k', categoria: 'Mates básicos', titulo: 'Rey y dama contra rey', dificultad: 1, objetivo: 'mate', jugadas: 30, fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1', texto: 'Técnica de la caja: dama a salto de caballo, achicá, traé el rey, mate. Cuidado con el ahogado.' },
  { id: 'kr-k', categoria: 'Mates básicos', titulo: 'Rey y torre contra rey', dificultad: 1, objetivo: 'mate', jugadas: 50, fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', texto: 'Torre corta, rey se acerca, jaque cuando los reyes se enfrentan.' },
  { id: 'krr-k', categoria: 'Mates básicos', titulo: 'Dos torres contra rey', dificultad: 1, objetivo: 'mate', jugadas: 15, fen: '8/8/3k4/8/8/8/8/R3K2R w - - 0 1', texto: 'La escalera: una torre corta, la otra da jaque.' },
  { id: 'kbb-k', categoria: 'Mates básicos', titulo: 'Dos alfiles contra rey', dificultad: 2, objetivo: 'mate', jugadas: 50, fen: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1', texto: 'Alfiles juntos, rey cerca, empujar hacia una esquina.' },
  { id: 'kbn-k', teorico: true, categoria: 'Mates básicos', titulo: 'Alfil y caballo contra rey', dificultad: 3, objetivo: 'mate', jugadas: 50, fen: '8/8/8/4k3/8/8/8/1N2KB2 w - - 0 1', texto: 'El más difícil de los mates básicos: el mate solo sale en la esquina del color del alfil. Para expertos.' },
  // ---- Peones ----
  { id: 'cuadrado', categoria: 'Finales de peones', titulo: 'Regla del cuadrado', dificultad: 1, objetivo: 'coronar', fen: '8/8/8/8/P6k/8/8/7K w - - 0 1', texto: 'El rey negro está fuera del cuadrado del peón.' },
  { id: 'oposicion-gana', categoria: 'Finales de peones', titulo: 'Oposición: ganar', dificultad: 1, objetivo: 'coronar', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', texto: 'Rey en sexta delante del peón: se gana siempre.' },
  { id: 'oposicion-tablas', categoria: 'Finales de peones', titulo: 'Oposición: defender', dificultad: 1, objetivo: 'tablas', jugadas: 20, fen: '8/4k3/8/4P3/4K3/8/8/8 b - - 0 1', texto: 'Tomá la oposición y no te muevas de delante del peón.' },
  { id: 'casillas-clave', categoria: 'Finales de peones', titulo: 'Casillas clave', dificultad: 2, objetivo: 'coronar', fen: '8/8/4k3/8/4K3/8/4P3/8 w - - 0 1', texto: 'Tu rey ya está en una casilla clave. No apures el peón.' },
  { id: 'peon-torre', categoria: 'Finales de peones', titulo: 'Peón de torre: tablas', dificultad: 1, objetivo: 'tablas', jugadas: 15, fen: '5k2/8/5K2/7P/8/8/8/8 b - - 0 1', texto: 'Llegá a la esquina.' },
  { id: 'ruptura', categoria: 'Finales de peones', titulo: 'Ruptura de tres contra tres', dificultad: 2, objetivo: 'coronar', fen: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1', texto: 'Un sacrificio de peón abre paso a otro.' },
  { id: 'rey-viajero', categoria: 'Finales de peones', titulo: 'El viaje del rey', dificultad: 2, objetivo: 'coronar', fen: '8/p5pp/1p2k3/8/2K5/8/PP4PP/8 w - - 0 1', texto: 'Tu rey llega antes a los peones del flanco de dama. Andá a comerlos.' },
  { id: 'doblados', categoria: 'Finales de peones', titulo: 'Contra peones doblados', dificultad: 2, objetivo: 'coronar', fen: '8/pp4p1/4k1p1/8/5K2/8/PP3PP1/8 w - - 0 1', texto: 'Los peones doblados de g no se defienden entre sí. Atacalos con el rey.' },
  { id: 'pasado-alejado', categoria: 'Finales de peones', titulo: 'Peón pasado alejado', dificultad: 2, objetivo: 'coronar', fen: '8/6pp/8/4k3/P7/4K3/6PP/8 w - - 0 1', texto: 'El peón de a distrae al rey negro.' },
  // ---- Torres ----
  { id: 'lucena', categoria: 'Finales de torres', titulo: 'Lucena: construir el puente', dificultad: 2, objetivo: 'ganar', fen: '4K3/4P1k1/8/8/8/8/3r4/5R2 w - - 0 1', texto: '♖f4, sacar el rey, y tapar los jaques con la torre en la cuarta fila.' },
  { id: 'philidor', categoria: 'Finales de torres', titulo: 'Philidor: tercera fila', dificultad: 2, objetivo: 'tablas', jugadas: 25, fen: '4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1', texto: 'Torre en la sexta; cuando el peón avance, jaques desde atrás.' },
  { id: 'torre-peon-menos', categoria: 'Finales de torres', titulo: 'Un peón menos, torre activa', dificultad: 2, objetivo: 'tablas', jugadas: 20, fen: 'R7/5pk1/6p1/7p/p6P/6P1/r4PK1/8 w - - 0 1', texto: 'Torre detrás del peón pasado rival y rey cerca de tus peones. Nada de pasividad.' },
  { id: 'torre-vs-peon', categoria: 'Finales de torres', titulo: 'Torre contra peón', dificultad: 2, objetivo: 'ganar', fen: '8/8/8/8/2k5/2p5/8/4K2R w - - 0 1', texto: 'Tu rey está cerca: frená el peón con el rey y la torre juntos.' },
  // ---- Piezas menores ----
  { id: 'alfil-equivocado', categoria: 'Piezas menores', titulo: 'Alfil del color equivocado', dificultad: 2, objetivo: 'tablas', jugadas: 20, fen: '7k/8/5K2/7P/2B5/8/8/8 b - - 0 1', texto: 'Juegan negras. El alfil no controla la casilla de coronación: quedate en la esquina.' },
  { id: 'alfil-gana', categoria: 'Piezas menores', titulo: 'Alfil y peón: el color correcto', dificultad: 2, objetivo: 'coronar', fen: '7k/8/5K2/7P/3B4/8/8/8 w - - 0 1', texto: 'Ahora el alfil sí controla h8. Echá al rey de la esquina sin ahogarlo.' },
  { id: 'distinto-color', categoria: 'Piezas menores', titulo: 'Alfiles de distinto color', dificultad: 2, objetivo: 'tablas', jugadas: 20, fen: '8/8/3k4/2p2p1p/1pP2P2/1P2K3/3B4/5b2 w - - 0 1', texto: 'Un peón menos, pero los alfiles van por colores distintos. Bloqueá y aguantá.' },
  { id: 'caballo-de-mas', categoria: 'Piezas menores', titulo: 'Convertir un caballo de más', dificultad: 2, objetivo: 'ganar', fen: '6k1/5ppp/8/8/8/5N2/5PPP/6K1 w - - 0 1', texto: 'Rey al centro, y rey y caballo juntos contra los peones.' },
  // ---- Dama ----
  { id: 'dama-vs-peon', categoria: 'Dama', titulo: 'Dama contra peón en séptima', dificultad: 3, objetivo: 'mate', jugadas: 60, fen: 'K7/8/8/8/8/8/3pk3/6Q1 w - - 0 1', texto: 'Jaques para obligar al rey a ponerse delante del peón; en cada tiempo libre, acercá tu rey.' },
  { id: 'dama-vs-peon-alfil', categoria: 'Dama', titulo: 'Peón de alfil: tablas con negras', dificultad: 2, objetivo: 'tablas', jugadas: 15, fen: '7K/8/8/8/8/3Q4/1kp5/8 b - - 0 1', texto: 'Juegan negras. Con el peón de alfil, el truco del ahogado en la esquina salva la partida.' },
];
