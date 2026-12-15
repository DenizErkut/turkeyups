# OG görselleri (1200x630) ve logo.png üretir. Çalıştır: python3 build/og.py
import json, os
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
N = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
NAVY, RED, BLUE = (10, 26, 44), (200, 16, 46), (143, 193, 234)
os.makedirs(f'{R}/assets/og', exist_ok=True)

def bolt(d, cx, cy, s, fill):
    pts = [(0.15, -1), (-0.6, 0.15), (-0.05, 0.15), (-0.2, 1), (0.6, -0.2), (0.05, -0.2)]
    d.polygon([(cx + x * s, cy + y * s) for x, y in pts], fill=fill)

def bg():
    im = Image.new('RGB', (1200, 630), NAVY); d = ImageDraw.Draw(im)
    for x in range(0, 1200, 40): d.line([(x, 0), (x, 630)], fill=(16, 36, 58))
    for y in range(0, 630, 40): d.line([(0, y), (1200, y)], fill=(16, 36, 58))
    d.rectangle([0, 620, 1200, 630], fill=RED)
    return im, d

def brand(d, x, y):
    d.ellipse([x, y, x + 64, y + 64], fill=RED); bolt(d, x + 32, y + 32, 24, 'white')
    d.text((x + 82, y + 4), 'TURKEY UPS', font=ImageFont.truetype(B, 34), fill='white')
    d.text((x + 84, y + 42), 'by OGS Power', font=ImageFont.truetype(N, 20), fill=BLUE)

# logo
lg = Image.new('RGBA', (512, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(lg)
d.ellipse([0, 0, 511, 511], fill=RED); bolt(d, 256, 256, 190, 'white'); lg.save(f'{R}/assets/logo.png')

# varsayılan: marka + ürün ailesi (dil: ar/fr, yalnızca Latin yazı; Arapça metin görsele gömülmez)
for lang, line in (('ar', 'UPS  •  Stabilizers  •  Converters  •  Inverters'), ('fr', 'UPS  •  Stabilisateurs  •  Convertisseurs  •  Onduleurs'), ('ru', 'UPS  •  Stabilizers  •  Converters  •  Inverters')):
    im, d = bg(); brand(d, 80, 90)
    d.text((80, 270), 'Power Protection', font=ImageFont.truetype(B, 76), fill='white')
    d.text((80, 365), 'Made in Türkiye', font=ImageFont.truetype(B, 76), fill=BLUE)
    d.text((80, 500), line, font=ImageFont.truetype(N, 28), fill=(200, 215, 230))
    im.save(f'{R}/assets/og/default-{lang}.jpg', quality=88)

# ürün başına
photos = json.load(open(f'{R}/build/photos.json'))
for slug in photos:
    if not os.path.exists(f'{R}/assets/img/products/{slug}.webp'): continue  # Faz-1: ürün fotoğrafı yok
    im, d = bg(); brand(d, 60, 50)
    p = Image.open(f'{R}/assets/img/products/{slug}.webp').convert('RGBA')
    box = Image.new('RGBA', (500, 500), (255, 255, 255, 255))
    p.thumbnail((470, 470)); box.paste(p, ((500 - p.width) // 2, (500 - p.height) // 2), p)
    im.paste(box.convert('RGB'), (650, 65))
    d.text((60, 300), slug.split('-')[0].upper(), font=ImageFont.truetype(B, 72), fill='white')
    d.text((60, 400), 'TURKEY UPS', font=ImageFont.truetype(N, 30), fill=BLUE)
    im.save(f'{R}/assets/og/{slug}.jpg', quality=85)
print('og:', len(os.listdir(f'{R}/assets/og')))
