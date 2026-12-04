"""Sitede kullanılan eski büyük görselleri WebP'ye çevirir (uzun kenar en fazla 2560px).

Kod içindeki /images/... yollarını tarar; galeri/ ve partners/ dışındakileri
public/images/opt/ altına WebP olarak yazar ve koddaki yolları günceller.
Orijinaller orijinal-gorseller/eski/ klasörüne taşınır (yayına girmez).
Kullanım: python3 scripts/eski-gorsel-optimize.py
"""
import os, re, shutil, glob
from PIL import Image, ImageOps

KAYNAK_DOSYALAR = glob.glob('src/**/*.ts*', recursive=True) + ['public/index.html']
os.makedirs('public/images/opt', exist_ok=True)
os.makedirs('orijinal-gorseller/eski', exist_ok=True)

def slug(ad):
    ad = os.path.basename(ad).lower()
    ad = re.sub(r'\.(jpg|jpeg|png)', '', ad)
    return re.sub(r'[^a-z0-9]+', '-', ad).strip('-')

metinler = {f: open(f, encoding='utf-8').read() for f in KAYNAK_DOSYALAR}
yollar = set()
for m in metinler.values():
    yollar |= set(re.findall(r"/images/[^'\"`\s)]+\.(?:jpe?g|png)", m, re.I))

donusum = {}
for yol in sorted(yollar):
    if yol.startswith(('/images/galeri/', '/images/partners/')):
        continue
    dosya = 'public' + yol
    if not os.path.isfile(dosya):
        continue
    hedef = f'/images/opt/{slug(yol)}.webp'
    im = ImageOps.exif_transpose(Image.open(dosya)).convert('RGB')
    o = min(1, 2560 / max(im.size))
    if o < 1:
        im = im.resize((round(im.size[0] * o), round(im.size[1] * o)), Image.LANCZOS)
    im.save('public' + hedef, 'WEBP', quality=82, method=6)
    donusum[yol] = hedef
    print(f'{yol} ({os.path.getsize(dosya)//1024}K) -> {hedef} ({os.path.getsize("public"+hedef)//1024}K)')

for f, m in metinler.items():
    yeni = m
    for eski, yeni_yol in donusum.items():
        yeni = yeni.replace(eski, yeni_yol)
    if yeni != m:
        open(f, 'w', encoding='utf-8').write(yeni)

# public/images altında artık kullanılmayan büyük orijinalleri yayından çıkar
for dosya in glob.glob('public/images/*') + glob.glob('public/images/hero/*'):
    if os.path.isfile(dosya) and dosya.lower().endswith(('.jpg', '.jpeg', '.png')):
        shutil.move(dosya, 'orijinal-gorseller/eski/' + os.path.relpath(dosya, 'public/images').replace('/', '__'))
