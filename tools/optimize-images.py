#!/usr/bin/env python3
"""Pravi AVIF i WebP verzije slika u više širina u assets/opt/.

Originalne JPEG/PNG slike ostaju gde jesu (služe kao rezerva za stare pregledače
i kao izvor). Posle dodavanja ili zamene slike pokreni: python3 tools/optimize-images.py
Potrebno: pip install pillow (sa AVIF podrškom, verzija 11 ili novija).
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'assets')
OUT = os.path.join(A, 'opt')

# folder -> (širine, kvalitet WebP, kvalitet AVIF)
JOBS = {
    'galerija': ([640, 1280], 78, 52),
    'tim':      ([720],       80, 55),
    'slike':    ([800, 1600], 78, 52),
    'sponzori': ([320],       85, 60),
}
# Galerija: ime fajla uvek nosi traženu širinu (-640, -1280), čak i kad je original uži i ne povećava se,
# jer js/main.js ne zna širinu pojedinačne fotografije. Ostali folderi nose stvarnu širinu (npr. -641),
# a tu širinu upisujemo ručno u index.html.
STABLE = {'galerija'}
SKIP = {'intelligent-investor.jpg', 'logo-icon.png'}   # male, prikazuju se u punoj veličini

def save(im, base, w, wq, aq):
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    for ext, kw in (('webp', dict(quality=wq, method=6)), ('avif', dict(quality=aq, speed=4))):
        im.save(f'{base}-{w}.{ext}', **kw)

n = 0
for folder, (widths, wq, aq) in JOBS.items():
    os.makedirs(os.path.join(OUT, folder), exist_ok=True)
    d = os.path.join(A, folder)
    for f in sorted(os.listdir(d)):
        name, ext = os.path.splitext(f)
        if ext.lower() not in ('.jpg', '.png') or f in SKIP or not (name[:1].isalnum()):
            continue
        im = Image.open(os.path.join(d, f))
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        for w in widths:
            save(im, os.path.join(OUT, folder, name), w if folder in STABLE else min(w, im.width), wq, aq)   # nikad ne povećava sliku
            n += 1
# male sličice (240 px) za traku u galeriji: pravi se samo ako još ne postoji
MALA = os.path.join(A, 'galerija', 'mala')
os.makedirs(MALA, exist_ok=True)
for f in sorted(os.listdir(os.path.join(A, 'galerija'))):
    name, ext = os.path.splitext(f)
    if ext.lower() == '.jpg' and not os.path.exists(os.path.join(MALA, f)):
        im = Image.open(os.path.join(A, 'galerija', f)).convert('RGB')
        im = im.resize((240, round(im.height * 240 / im.width)), Image.LANCZOS)
        im.save(os.path.join(MALA, f), quality=70, progressive=True)
        print('nova sličica:', f)
print('gotovo, napravljeno varijanti:', n * 2)
