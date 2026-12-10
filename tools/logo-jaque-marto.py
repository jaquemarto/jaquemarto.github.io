# Genera el logotipo "Jaque Marto" como SVG con las letras convertidas a trazos.
# Tipografía: Bodoni Moda (SIL Open Font License), itálica para "Jaque" y romana para "Marto".
# Uso: python tools/logo-jaque-marto.py <carpeta con BodoniModa-*.ttf>   (por defecto C:/Windows/Fonts)
# Sale: src/assets/logo/{apilado,linea,monograma}.svg
# Todo en un solo color (currentColor): el logo es monocromo, negro en temas claros y blanco en oscuros.
# Regla del dueño: nunca azul y amarillo, sea el tema que sea.
import sys, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

DIR = sys.argv[1] if len(sys.argv) > 1 else 'C:/Windows/Fonts'
SALIDA = 'src/assets/logo'
os.makedirs(SALIDA, exist_ok=True)

def fuente(archivo, wght, opsz):
    f = TTFont(os.path.join(DIR, archivo))
    return instantiateVariableFont(f, {'wght': wght, 'opsz': opsz})

def palabra(f, texto, x, y, escala, tracking=0):
    """Devuelve (d, bbox) de la palabra en coordenadas SVG (y hacia abajo)."""
    gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f['hmtx']
    svg = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
    caja = BoundsPen(gs)
    cx = 0
    for ch in texto:
        g = cmap[ord(ch)]
        t = (escala, 0, 0, -escala, x + cx * escala, y)
        gs[g].draw(TransformPen(svg, t)); gs[g].draw(TransformPen(caja, t))
        cx += hmtx[g][0] + tracking
    return svg.getCommands(), caja.bounds

def guardar(nombre, partes, margen=6):
    x0 = min(b[0] for _, b, _ in partes) - margen; y0 = min(b[1] for _, b, _ in partes) - margen
    x1 = max(b[2] for _, b, _ in partes) + margen; y1 = max(b[3] for _, b, _ in partes) + margen
    caminos = ''.join(f'<path fill="{c}" d="{d}"/>' for d, _, c in partes)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.0f} {y0:.0f} {x1 - x0:.0f} {y1 - y0:.0f}" '
           f'role="img" aria-label="Jaque Marto">{caminos}</svg>')
    open(os.path.join(SALIDA, nombre), 'w', encoding='utf-8').write(svg)
    print(nombre, len(svg), 'bytes')

ACENTO = 'currentColor'
ita = fuente('BodoniModa-Italic-VariableFont_opsz,wght.ttf', 600, 12)
rom = fuente('BodoniModa-VariableFont_opsz,wght.ttf', 800, 14)
upm = rom['head'].unitsPerEm

# Apilado (menú): "Jaque" chico en itálica, centrado sobre "Marto"; la cola de la q baja entre las letras.
e = 100 / upm
dm, bm = palabra(rom, 'Marto', 0, 0, e, tracking=-10)
ancho_m = bm[2] - bm[0]
e2 = 84 / upm
_, bj = palabra(ita, 'Jaque', 0, 0, e2)
dj, bj = palabra(ita, 'Jaque', bm[0] + (ancho_m - (bj[2] - bj[0])) / 2 - bj[0] + 10, -76, e2)
guardar('apilado.svg', [(dj, bj, ACENTO), (dm, bm, 'currentColor')])

# En una línea (cabeceras anchas).
dj, bj = palabra(ita, 'Jaque', 0, 0, e)
dm, bm = palabra(rom, 'Marto', bj[2] + 24, 0, e, tracking=-10)
guardar('linea.svg', [(dj, bj, ACENTO), (dm, bm, 'currentColor')])

# Monograma JM (ícono de la pestaña y de la app): J itálica y M romana, juntas sin pisarse.
dJ, bJ = palabra(ita, 'J', 0, 0, e)
dM, bM = palabra(rom, 'M', bJ[2] + 2, 0, e)
guardar('monograma.svg', [(dJ, bJ, ACENTO), (dM, bM, 'currentColor')])
