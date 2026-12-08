# Escuela de Ajedrez

App web para aprender ajedrez desde cero. Incluye:

- un curso por módulos;
- aperturas con repaso espaciado;
- táctica con puzzles de Lichess;
- finales;
- partidas contra Stockfish o entre dos personas;
- análisis, enciclopedia de aperturas y ajustes de tablero, piezas y estilos.

Todo funciona en tu computadora: el motor de ajedrez, los puzzles y las aperturas vienen incluidos y no hace falta internet para jugar. Solo la música de YouTube necesita conexión.

---

## Abrirla en otra computadora

### 1. Instalar lo necesario (una sola vez)

- **Node.js 22 o más nuevo.** Bajá la versión **LTS** de <https://nodejs.org> e instalala con las opciones por defecto.
  Para revisar que quedó instalado, abrí una terminal (en Windows, PowerShell) y escribí:

  ```powershell
  node -v
  ```

  Tiene que mostrar `v22…` o un número mayor.
- **Git** (para descargar el repo): <https://git-scm.com>.
- **GitHub CLI** (opcional, facilita el inicio de sesión): <https://cli.github.com>.

### 2. Descargar el proyecto

El repo es **privado**, así que primero tenés que iniciar sesión con tu cuenta de GitHub:

```powershell
gh auth login
```

Elegí **GitHub.com → HTTPS → Login with a web browser** y seguí los pasos. Después descargá el proyecto:

```powershell
gh repo clone martinbacaeditor2/ajedrez
```

```powershell
cd ajedrez
```

> **Sin terminal:** en <https://github.com/martinbacaeditor2/ajedrez> (con tu sesión iniciada), tocá el botón verde **Code → Download ZIP**, descomprimilo y abrí una terminal dentro de esa carpeta.

### 3. Instalar las dependencias (una sola vez)

```powershell
npm install
```

Tarda uno o dos minutos y crea la carpeta `node_modules`.

### 4. Abrir la app

```powershell
npm run dev
```

Abrí en el navegador **<http://localhost:5199>**.

Para cerrarla, volvé a la terminal y apretá `Ctrl + C`. Para usarla otro día, repetí solo el paso 4: los pasos 1 a 3 se hacen una sola vez.

---

## Tu progreso

El avance (lecciones hechas, repasos de aperturas, puzzles, ajustes) se guarda **en el navegador** de cada computadora. No viaja con el repo: en una computadora nueva la app arranca de cero.

Si borrás los datos del navegador para `localhost`, también se borra el progreso.

---

## Traer los últimos cambios

Si después hay cambios nuevos en GitHub, dentro de la carpeta del proyecto corré:

```powershell
git pull
```

```powershell
npm install
```

y después `npm run dev` como siempre.

---

## Otros comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre la app para usarla o editarla. Los cambios en el código se ven al instante. |
| `npm run build` | Genera la versión final en la carpeta `dist/`. |
| `npm run preview` | Abre esa versión final (primero hay que correr `npm run build`). |
| `npm run validar` | Revisa que todas las lecciones, aperturas y finales tengan jugadas legales. Con `npm run validar -- --motor` también las revisa con Stockfish. |

> La carpeta `dist/` no se abre con doble clic en `index.html`: el motor y los puzzles necesitan un servidor. Usá `npm run preview`, o subila a un hosting estático (GitHub Pages, Netlify, Vercel).

### Para regenerar los datos (no hace falta para usar la app)

Los puzzles y las aperturas ya vienen listos en `public/`. Solo hace falta regenerarlos si querés cambiar la selección:

- `npm run puzzles` lee la base de puzzles de Lichess de `datos-crudos/puzzles/lichess_db_puzzle.csv.zst`.
- `npm run aperturas` lee los `.tsv` de [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) de `datos-crudos/aperturas/`.

La carpeta `datos-crudos/` no se sube al repo porque es muy pesada. Hay que descargar esos archivos aparte.

---

## Problemas comunes

- **`la ejecución de scripts está deshabilitada en este sistema` (PowerShell en Windows):** Windows bloquea el script `npm.ps1`. Escribí `npm.cmd` en lugar de `npm`; hace lo mismo y no cambia ninguna configuración:

  ```powershell
  npm.cmd install
  ```

  ```powershell
  npm.cmd run dev
  ```

  Si preferís que `npm` funcione normal en PowerShell, corré esto una sola vez (solo afecta a tu usuario):

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

- **`npm` o `node` no se reconoce:** Node.js no quedó instalado o falta reiniciar la terminal. Cerrala, abrila de nuevo y probá `node -v`.
- **`Port 5199 is already in use`:** la app ya está abierta en otra terminal. Usá esa, o cerrala con `Ctrl + C`.
- **La página queda en blanco después de actualizar:** cerrá la app con `Ctrl + C`, corré `npm install` y abrila de nuevo con `npm run dev`.
- **El clon pide usuario y contraseña:** GitHub ya no acepta contraseñas desde la terminal. Corré `gh auth login` y volvé a intentar.

---

## Créditos

- Motor: [Stockfish](https://stockfishchess.org) (GPLv3), versión para navegador.
- Tablero: [chessground](https://github.com/lichess-org/chessground) de Lichess (GPLv3).
- Reglas: [chess.js](https://github.com/jhlywa/chess.js) (BSD-2).
- Puzzles y aperturas: bases públicas de [Lichess](https://database.lichess.org) (CC0).
- Piezas: los créditos y licencias de cada juego están en [`public/piezas/CREDITOS.md`](public/piezas/CREDITOS.md).
