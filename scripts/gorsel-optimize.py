"""orijinal-gorseller/ klasöründeki fotoğrafları web için optimize eder.

Her fotoğraf için public/images/galeri/ altına iki WebP üretir:
  <ad>-k.webp  : küçük boy (genişlik 900px)  -> sayfadaki ızgara
  <ad>-b.webp  : büyük boy (uzun kenar 2560px) -> tıklanınca açılan tam ekran
Ayrıca src/data/galeri.json dosyasına boyut bilgilerini yazar.
Kullanım: python3 scripts/gorsel-optimize.py
"""
import json, os, re, unicodedata
from PIL import Image, ImageOps

KAYNAK = 'orijinal-gorseller'
HEDEF = 'public/images/galeri'
os.makedirs(HEDEF, exist_ok=True)

def slug(ad):
    ad = ad.replace('İ', 'I').replace('ı', 'i')
    ad = unicodedata.normalize('NFKD', ad).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', ad).strip('-')

def kaydet(im, yol, kalite):
    im.save(yol, 'WEBP', quality=kalite, method=6)

kayitlar = {}
for dosya in sorted(os.listdir(KAYNAK)):
    if not dosya.lower().endswith(('.jpg', '.jpeg', '.png')):
        continue
    ad = slug(os.path.splitext(dosya)[0])
    im = ImageOps.exif_transpose(Image.open(os.path.join(KAYNAK, dosya))).convert('RGB')
    w, h = im.size
    # Büyük boy: uzun kenar en fazla 2560px
    o = min(1, 2560 / max(w, h))
    buyuk = im.resize((round(w * o), round(h * o)), Image.LANCZOS) if o < 1 else im
    kaydet(buyuk, f'{HEDEF}/{ad}-b.webp', 85)
    # Küçük boy: genişlik en fazla 900px
    o2 = min(1, 900 / w)
    kucuk = im.resize((round(w * o2), round(h * o2)), Image.LANCZOS) if o2 < 1 else im
    kaydet(kucuk, f'{HEDEF}/{ad}-k.webp', 80)
    kayitlar[ad] = {'k': f'/images/galeri/{ad}-k.webp', 'b': f'/images/galeri/{ad}-b.webp',
                    'w': kucuk.size[0], 'h': kucuk.size[1]}
    print(dosya, '->', ad, buyuk.size, kucuk.size)

os.makedirs('src/data', exist_ok=True)
with open('src/data/galeri.json', 'w', encoding='utf-8') as f:
    json.dump(kayitlar, f, ensure_ascii=False, indent=1)
