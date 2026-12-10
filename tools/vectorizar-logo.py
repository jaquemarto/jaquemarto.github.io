# Pasa el logo "Jaque Marto" (imagen hecha con Google Flow, tools/logo-flow.png) a SVG con trazos.
# Uso: python tools/vectorizar-logo.py
# Sale: src/assets/logo/{linea,apilado,marca}.svg en currentColor (monocromo: nunca azul y amarillo)
# y public/favicon.svg (blanco sobre negro).
import cv2, numpy as np

ESC = 4  # se agranda antes de umbralizar para que los bordes salgan suaves
img = cv2.imread('tools/logo-flow.png', cv2.IMREAD_GRAYSCALE)
img = cv2.resize(img, None, fx=ESC, fy=ESC, interpolation=cv2.INTER_CUBIC)
img = cv2.GaussianBlur(img, (0, 0), 1.6)
_, tinta = cv2.threshold(img, 128, 255, cv2.THRESH_BINARY_INV)

def caminos(mascara, dx=0, dy=0):
    cs, _ = cv2.findContours(mascara, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = []
    for c in cs:
        if cv2.contourArea(c) < 30 * ESC * ESC:
            continue
        a = cv2.approxPolyDP(c, 0.35 * ESC, True).reshape(-1, 2)
        pts = [f'{(x - dx) / ESC:.1f} {(y - dy) / ESC:.1f}' for x, y in a]
        d.append('M' + 'L'.join(pts) + 'Z')
    return ''.join(d)

def caja(m):
    ys, xs = np.nonzero(m)
    return xs.min(), ys.min(), xs.max(), ys.max()

def svg(partes, ancho, alto, extra=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ancho:.0f} {alto:.0f}" role="img" '
            f'aria-label="Jaque Marto">{extra}<path fill="currentColor" fill-rule="evenodd" d="{partes}"/></svg>')

M = 6  # margen
x0, y0, x1, y1 = caja(tinta)
# Columnas vacías: separan "Jaque" de "Marto" (el hueco más ancho).
cols = np.nonzero(tinta[:, x0:x1].any(axis=0) == 0)[0] + x0
huecos = np.split(cols, np.nonzero(np.diff(cols) > 1)[0] + 1)
corte = max(huecos, key=len)
cx = int(corte.mean())

def recorte(xa, xb):
    m = np.zeros_like(tinta); m[:, xa:xb] = tinta[:, xa:xb]; return m

# En una línea
d = caminos(tinta, x0 - M * ESC, y0 - M * ESC)
open('src/assets/logo/linea.svg', 'w').write(svg(d, (x1 - x0) / ESC + 2 * M, (y1 - y0) / ESC + 2 * M))

# Apilado: "Jaque" arriba, "Marto" abajo, alineados a la izquierda
jq, mt = recorte(0, cx), recorte(cx, tinta.shape[1])
ja, ma = caja(jq), caja(mt)
sep = 4 * ESC
alto_j = ja[3] - ja[1]
dj = caminos(jq, ja[0] - M * ESC, ja[1] - M * ESC)
dm = caminos(mt, ma[0] - M * ESC, ma[1] - M * ESC - alto_j - sep)
ancho = max(ja[2] - ja[0], ma[2] - ma[0]) / ESC + 2 * M
alto = (alto_j + sep + ma[3] - ma[1]) / ESC + 2 * M
open('src/assets/logo/apilado.svg', 'w').write(svg(dj + dm, ancho, alto))

# Marca: la "t" con la cruz del rey y el tablerito (los dos últimos trazos de la derecha)
cols_m = np.nonzero(mt.any(axis=0))[0]
grupos = np.split(cols_m, np.nonzero(np.diff(cols_m) > 1)[0] + 1)
xa = grupos[-2][0] if len(grupos) >= 2 else grupos[-1][0]
mk = recorte(xa, tinta.shape[1]); ka = caja(mk)
w, h = (ka[2] - ka[0]) / ESC, (ka[3] - ka[1]) / ESC
open('src/assets/logo/marca.svg', 'w').write(svg(caminos(mk, ka[0] - M * ESC, ka[1] - M * ESC), w + 2 * M, h + 2 * M))

# Favicon: la marca en blanco sobre un cuadrado negro redondeado
L = max(w, h) * 1.16
d = caminos(mk, ka[0] - (L - w) / 2 * ESC, ka[1] - (L - h) / 2 * ESC)
fav = svg(d, L, L, f'<rect width="{L:.0f}" height="{L:.0f}" rx="{L * 0.2:.0f}" fill="#111"/>').replace('currentColor', '#fff')
open('public/favicon.svg', 'w').write(fav)
print('corte en', cx // ESC, '| grupos marca', len(grupos))
