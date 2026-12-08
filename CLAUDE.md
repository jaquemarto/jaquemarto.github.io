# Escuela de ajedrez: notas para Claude

Contexto para seguir trabajando en este proyecto desde cualquier computadora.

## Qué es
Web personal para aprender ajedrez de cero, al estilo Chessly. Hecha con Vite, React 19 y TypeScript, usa chessground y chess.js, y tiene Stockfish en el navegador. Es para uso personal del dueño, todo en español rioplatense.

## Cómo correrlo
- `npm install` y `npm run dev`. En PowerShell, si `npm` falla por la política de ejecución, usar `npm.cmd`.
- `npm run build` debe compilar sin errores.

## Dónde está el contenido (`src/content`)
- **`tipos.ts`:** tipos de paso de las lecciones.
  - `texto`
  - `jugada`: `solucion` alterna jugadas del alumno y del rival. `|` separa alternativas, `#` acepta cualquier mate y `guiada: true` marca un ejercicio que pide una jugada concreta.
  - `estrellas`
  - `jugar`: objetivo `mate`, `coronar`, `tablas` o `ganar`.
  - `pregunta`
  - `casilla`
- **Formato de los textos:** lo dibuja `src/components/Texto.tsx`, y la referencia completa está en el comentario de arriba del archivo.
  - El primer párrafo se muestra como idea principal.
  - `- **1. Título**: detalle` arma una lista de pasos numerados.
  - `- **Término**: definición` muestra el término con la definición debajo.
  - `> texto`, `Regla…:` y `Cuidado:` se muestran como recuadros.
  - El párrafo que sigue a una lista se muestra como conclusión.
- **`util.ts`:** `desde('1.e4 e5 …')` devuelve la FEN después de esa secuencia.
- **`curso/`:** 12 módulos (`m1`…`m12`), que `curso/index.ts` junta en `MODULOS`.
  - `curso/extras.ts` agrega pasos (`PASOS_EXTRA`, por id de lección) y lecciones (`LECCIONES_EXTRA`, por id de módulo) sin tocar los archivos originales.
- **`finales.ts`:** ejercicios de finales.
- **`glosario.ts`:** glosario, que se muestra en `pages/Glosario.tsx`.
- **`aperturas/`:** repertorio de aperturas.

## Validar el contenido (siempre después de editar ejercicios)
- `node tools/validar.mjs`: legalidad, FEN, soluciones.
- `node tools/validar.mjs --motor`: además revisa cada jugada con Stockfish, avisa si hay otra jugada casi igual de buena y valida los objetivos de `jugar`.
  - Tarda varios minutos.
  - Se puede limitar con `--solo=curso|aperturas|finales` o `--modulo=m8,m9`.
- `node tools/consulta.mjs "fen:<FEN>|<jugadas>" <profundidad> <n>`: muestra las mejores líneas del motor.
- Objetivo: 0 errores y 0 avisos.

## Reglas del dueño
- El contenido inspirado en libros (por ejemplo "How to Win at Chess" de Levy Rozman) se escribe con explicaciones y ejemplos propios. No copiar texto ni ejemplos del libro.
- No hacer commit ni push sin que el dueño lo pida.
- Los mensajes de commit van en español.
- Repo privado en GitHub, rama `main`.
