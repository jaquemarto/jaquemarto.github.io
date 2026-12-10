# Escuela de ajedrez: notas para Claude

Contexto para seguir trabajando en este proyecto desde cualquier computadora.

## Qué es
Web personal para aprender ajedrez de cero, al estilo Chessly. Hecha con Vite, React 19 y TypeScript, usa chessground y chess.js, y tiene Stockfish en el navegador. Es para uso personal del dueño, todo en español rioplatense.

## Nombre y logotipo
- La app se llama **Jaque Marto** (juego con "jaque mate" y el apodo del dueño).
- Logotipo: letra sin serifa, con la cruz del rey sobre la "t" y la "o" como tablerito de 2×2. Lo diseñó Google Flow (Nano Banana 3); la imagen original es `tools/logo-flow.png` y `python tools/vectorizar-logo.py` la pasa a SVG: `src/assets/logo/` (`linea`, `apilado` y `marca`) y `public/favicon.svg`. El componente es `src/components/Logo.tsx`.
- Regla del dueño: el logo va monocromo (negro en temas claros, blanco en oscuros). Nunca azul y amarillo, sea el tema que sea.

## Cuentas y guardado en la nube (Firebase, plan gratis)
- Login con Google y progreso en Firestore, documento `usuarios/<uid>` con el progreso en JSON (`datos`).
- `src/store/nube.ts`: sesión, fusión al entrar (`fusionarProgreso` en `progreso.ts`), subida 2 s después de cada cambio y escucha de otros dispositivos. Al cerrar sesión se borra el progreso local (queda en la cuenta).
- `src/components/Cuenta.tsx`: botón "Entrar" en Inicio, sección "Tu cuenta" en Ajustes y avatar en el menú.
- Configuración en `src/firebase-config.ts` (datos públicos por diseño). Si `apiKey` está vacío, no aparece nada y la app anda sin cuentas. Firebase se carga aparte, solo si está configurado.
- Reglas de seguridad en `firestore.rules`: cada uno lee y escribe solo su documento. Se pegan en la consola de Firebase.
- En Authentication > Settings > Authorized domains tiene que estar el dominio de GitHub Pages.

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
- **Ejemplos e ilustraciones:** `curso/ejemplos.ts` les da a los pasos de texto y pregunta ejemplos en tablero que se ven como "Ejemplo 1 de 3 ‹ ›" (`ejemplos`), o un dibujo en lugar del tablero (`ilustracion`: `valores`, `reloj`, `entrenamiento`, `jerarquia`, `progreso`, en `components/Ilustracion.tsx`).
  - La clave es `<id de lección>#<número de paso desde 0>`.
  - Regla del dueño: lo que se explica se muestra. Ningún paso teórico queda con el tablero vacío.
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

## Skins de tablero y piezas
- **Todo está en `src/chess/skins.ts`.** `cssSkins()` arma el CSS global que usa chessground, así que cambiar de skin cambia todos los tableros de la app.
  - `TABLEROS`: tableros dibujados como SVG (colores y texturas).
  - `PIEZAS`: juegos en SVG hechos sobre las piezas cburnett (`piezas-base.ts`).
    - `recolor()`: solo cambia colores.
    - `estampada()`: rellena el cuerpo con una trama o degradé y conserva la silueta clásica. Las tramas son `cuadrille`, `estrellitas`, `corazones`, `mariposas`, `degrade` y `destellos`.
    - `mezclada()`: un estampado distinto para cada pieza.
    - `popPlano()`: agrega adornos al lado de la pieza.
  - Juegos en imagen: viven en `public/piezas/<id>/{w,b}{P,N,B,R,Q,K}` y se eligen con el id `x:<id>`.
    - Los de Lichess los baja `tools/piezas-lichess.mjs` y se listan en `public/piezas/indice.json`.
    - Los propios (webp) se listan en `PROPIOS`, en `skins.ts`.
- **Ajustes** (`src/pages/Ajustes.tsx`) tiene un tablero grande de prueba, al lado de los selectores, que cambia en vivo y se puede mover.
- **Juegos "Pop-punk"**, inspirados en la estética de Olivia Rodrigo: lila y ciruela, mariposas, estrellas, corazones, cuadrillé y brillitos. Todo es diseño propio: nada de tapas de discos, logos, letras ni fotos.
  - En imagen, hechos con Google Flow: `poppunk` (lila), `poppunk-fantasia`, `poppunk-clasicas` (Staunton nacaradas) y `poppunk-ilustradas` (dibujo plano con contorno).
  - En SVG: `poppunk-plano`, `pp-cuadrille`, `pp-estrellas`, `pp-corazones`, `pp-mariposas`, `pp-degrade` y `pp-mezcla`.
  - Regla del dueño: las piezas tienen que entenderse al jugar. El diseño va adentro de una silueta clásica; no se deforma la pieza.
- **Estilo "Van Gogh"** (`vangogh` en Ajustes): en modo claro es trigo, girasoles y almendro; en oscuro, "La noche estrellada".
  - Variables y decoración: bloque `Estilo Van Gogh` al final de `src/styles.css`.
  - Fondos pintados con Google Flow en `src/assets/vangogh/` (`almendro.webp` claro, `noche.webp` oscuro), con `background-size: cover`. Van solo en el fondo de la web; tarjetas, calendario y menú quedan lisos (pedido del dueño).
  - Tableros `noche-estrellada`, `girasoles` y `almendro` (textura `pinceladas`) en `skins.ts`. Las piezas SVG con pinceladas se probaron y el dueño no las quiso; las piezas son `x:vangogh` (imagen hecha con Flow).
  - Stickers `girasol`, `remolino` y `astro` en `Adornos.tsx`.
- **Cómo hacer un juego nuevo en imagen:**
  1. En Google Flow (Nano Banana, formato 1:1), generar la pieza blanca sobre fondo verde chroma puro, sin sombra.
  2. Sobre esa imagen, pedir las demás piezas con "Replace the X with…" para mantener el mismo estilo.
  3. Hacer las negras recoloreando cada blanca a ciruela oscuro (#2a1838).
  4. Recortar cada imagen con `python tools/recortar-pieza.py <crudo.jpg> public/piezas/<id>/wP.webp P` y borrar los `-prev.png`.
  5. Sumar el juego a `PROPIOS` y a la línea de créditos de Ajustes.

## Reglas del dueño
- El contenido inspirado en libros (por ejemplo "How to Win at Chess" de Levy Rozman) se escribe con explicaciones y ejemplos propios. No copiar texto ni ejemplos del libro.
- No hacer commit ni push sin que el dueño lo pida.
- Los mensajes de commit van en español.
- Repo público en GitHub (jaquemarto/jaquemarto.github.io, rama `main`), publicado en GitHub Pages: https://jaquemarto.github.io/ . Lo compila y publica `.github/workflows/pages.yml` en cada push a `main`.
