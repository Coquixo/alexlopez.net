"""Regenerates src/data/portrait.json from a photo and a mask of the person.

pip install numpy pillow scipy "rembg[cpu]"
rembg i -om -m u2net_human_seg photo.png mask.png
python scripts/portrait.py photo.png mask.png src/data/portrait.json
"""
import json
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N

CROP = (150, 0, 1110, 1067)  # left, top, right, bottom in the photo
W, H = 220, 245

photo = np.asarray(Image.open(sys.argv[1]).convert('L').crop(CROP)).astype(float)
mask = np.asarray(Image.open(sys.argv[2]).convert('L').crop(CROP)).astype(float) / 255

# strengthen small shadows so the eyes, nose, mouth and beard stay readable
def near(radius):
    return N.gaussian_filter(photo * mask, radius) / np.maximum(N.gaussian_filter(mask, radius), .05)


fine = N.gaussian_filter(photo, 1.5)
light = np.minimum(photo, 205) + (fine - near(16)) * 1.9 + (fine - near(45)) * .5
mask = N.grey_erosion(mask, size=(7, 7))  # drop the rim where the backdrop shows through the hair


def shrink(a):
    return np.asarray(Image.fromarray(a.astype('float32')).resize((W, H), Image.LANCZOS))


light, inside = shrink(light), shrink(mask) > .5
low, high = np.percentile(light[inside], [6, 96])
tone = np.clip((light - low) / (high - low), 0, 1) ** 1.25

segments = []
for y in range(0, H - 2, 2):
    fade = min(1, (H - y) / 50)
    x = 0
    while x < W:
        if not inside[y, x]:
            x += 1
            continue
        most = round(1 + tone[y, x] * 5)
        n = 1
        while n < most and x + n < W and inside[y, x + n] and abs(tone[y, x + n] - tone[y, x]) < .16:
            n += 1
        segments += [x, y, n, round(float(tone[y, x:x + n].mean() * fade) * 9)]
        x += n + 1
json.dump({'w': W, 'h': H, 'segments': segments}, open(sys.argv[3], 'w'), separators=(',', ':'))
print(len(segments) // 4, 'dashes')
