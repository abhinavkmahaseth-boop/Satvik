#!/usr/bin/env python3
"""Make assets/images/og-image.jpg (1200x630), the picture shown when the site is
shared on WhatsApp, Instagram or Facebook. Run again after replacing the photo.
Needs Pillow and a folder with PlayfairDisplay-VF.ttf, Poppins-Medium.ttf and
Poppins-SemiBold.ttf (Google Fonts, OFL):  python3 tools/og_image.py path/to/fonts"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
FONTS = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/fonts')
PHOTO = os.path.join(ROOT, 'assets/images/about-thali.webp')
W, H = 1200, 630
PAPER, INK, VERM, BRASS, BURG = (255, 247, 231), (48, 34, 29), (163, 47, 32), (191, 135, 60), (80, 23, 39)

img = Image.new('RGB', (W, H), PAPER)
photo = Image.open(PHOTO).convert('RGB')
pw = 560
scale = max(pw / photo.width, H / photo.height)
photo = photo.resize((round(photo.width * scale), round(photo.height * scale)), Image.LANCZOS)
x0 = (photo.width - pw) // 2
y0 = (photo.height - H) // 2
img.paste(photo.crop((x0, y0, x0 + pw, y0 + H)), (W - pw, 0))

d = ImageDraw.Draw(img)
d.rectangle((W - pw - 8, 0, W - pw - 1, H), fill=BRASS)
d.rectangle((0, H - 14, W - pw - 8, H), fill=BURG)

play = ImageFont.truetype(os.path.join(FONTS, 'PlayfairDisplay-VF.ttf'), 118)
try:
    play.set_variation_by_axes([700])
except Exception:
    pass
sub = ImageFont.truetype(os.path.join(FONTS, 'PlayfairDisplay-VF.ttf'), 44)
try:
    sub.set_variation_by_axes([600])
except Exception:
    pass
body = ImageFont.truetype(os.path.join(FONTS, 'Poppins-Medium.ttf'), 30)
small = ImageFont.truetype(os.path.join(FONTS, 'Poppins-SemiBold.ttf'), 22)

x = 64
d.text((x, 80), 'PURE VEG CATERING', font=small, fill=BRASS, spacing=0)
d.text((x, 118), 'Satvik', font=play, fill=VERM)
d.line((x, 278, x + 120, 278), fill=BRASS, width=3)
d.text((x, 300), 'A feast for every', font=sub, fill=INK)
d.text((x, 352), 'occasion', font=sub, fill=INK)
d.text((x, 450), 'Weddings · Poojas · Office meals', font=body, fill=INK)
d.text((x, 494), 'Nere–Panvel, Navi Mumbai', font=body, fill=(91, 74, 66))

img.save(os.path.join(ROOT, 'assets/images/og-image.jpg'), quality=86, optimize=False, progressive=True)
print('wrote assets/images/og-image.jpg')
