# Recorta una pieza generada sobre fondo verde (chroma) y la deja como webp 640x640 con fondo transparente.
# Uso: python tools/recortar-pieza.py crudo/wP.jpg public/piezas/<id>/wP.webp P [#contorno]   (rol: P N B R Q K)
# El contorno es opcional (por defecto ciruela #2c1a42; para Van Gogh se usó azul noche #0b1330).
# Necesita Pillow, numpy y scipy. Además guarda <destino>-prev.png con una vista previa sobre casillas lila (borrala antes de commitear).
import sys, numpy as np
from PIL import Image, ImageFilter
src, dst, rol = sys.argv[1], sys.argv[2], sys.argv[3]
ALTO = {'K':552,'Q':536,'B':512,'N':500,'R':484,'P':432}[rol]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
r,g,b = im[...,0],im[...,1],im[...,2]
# "verdosidad": cuanto supera el verde al mayor de rojo y azul
d = g - np.maximum(r,b)
a = np.clip(1 - (d-30)/(90-30), 0, 1)           # d<=30 opaco, d>=90 transparente
alpha = Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
a = np.asarray(alpha).astype(np.float32)/255
# despill: limitar el verde al maximo de rojo y azul
g2 = np.minimum(g, np.maximum(r,b))
rgb = np.stack([r,g2,b],-1)
# quedarse con el componente grande (descarta motas)
mask = a>0.5
from scipy import ndimage
lab,n = ndimage.label(mask)
if n>1:
    sizes = ndimage.sum(mask,lab,range(1,n+1)); keep = 1+int(np.argmax(sizes))
    big = ndimage.binary_dilation(lab==keep, iterations=3); a = a*big
out = Image.fromarray(np.dstack([rgb,a*255]).astype(np.uint8))
bbox = out.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
out = out.crop(bbox)
w,h = out.size; s = min(ALTO/h, 540/w)
out = out.resize((round(w*s),round(h*s)), Image.LANCZOS)
lienzo = Image.new('RGBA',(640,640),(0,0,0,0))
lienzo.paste(out,((640-out.width)//2, 578-out.height),out)
# contorno oscuro para leer bien la pieza en casillas claras
A = lienzo.getchannel('A')
borde = A.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1))
hexa = sys.argv[4].lstrip('#') if len(sys.argv) > 4 else '2c1a42'
fondo = Image.new('RGBA',(640,640),tuple(int(hexa[i:i+2],16) for i in (0,2,4))+(0,)); fondo.putalpha(borde)
lienzo = Image.alpha_composite(fondo, lienzo)
lienzo.save(dst,'WEBP',quality=90,method=6)
# vista previa sobre casillas del tablero lila
prev = Image.new('RGB',(320,160),'#f1ebfa'); prev.paste('#a38ad3',(160,0,320,160))
ch = lienzo.resize((160,160),Image.LANCZOS); prev.paste(ch,(0,0),ch); prev.paste(ch,(160,0),ch)
p2 = lienzo.resize((48,48),Image.LANCZOS); prev.paste(p2,(4,108),p2); prev.paste(p2,(164,108),p2)
prev.save(dst.rsplit('.',1)[0]+'-prev.png')
print(dst, lienzo.getchannel('A').getbbox())
