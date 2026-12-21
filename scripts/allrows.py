"""Contact sheets: one row per post with every downloaded image (_0.._N, _f0.._f9), labelled.
usage: allrows.py <name> <code>..."""
import os, sys, glob, re
from PIL import Image, ImageDraw
R = 'research'; W, H, ROWS, COLS = 118, 200, 8, 14
codes = sys.argv[2:]; out = sys.argv[1]
os.makedirs(f'{R}/sheets', exist_ok=True)
def key(f):
    s = f.rsplit('_', 1)[1][:-4]
    return (1, int(s[1:])) if s.startswith('f') else (0, int(s))
for k in range(0, len(codes), ROWS):
    chunk = codes[k:k+ROWS]
    S = Image.new('RGB', (COLS*W, len(chunk)*(H+14)), 'white'); dr = ImageDraw.Draw(S)
    for r, c in enumerate(chunk):
        fs = sorted([f for f in glob.glob(f'{R}/raw/{c}_*.jpg') if re.fullmatch(re.escape(c)+r'_f?\d+', os.path.basename(f)[:-4])], key=key)
        if any('_f' in f for f in fs): fs = [f for f in fs if '_f' in f]
        for i, f in enumerate(fs[:COLS]):
            im = Image.open(f).convert('RGB'); im.thumbnail((W-2, H))
            S.paste(im, (i*W + (W-im.width)//2, r*(H+14)))
            dr.text((i*W+3, r*(H+14)+H+1), ('' if i else c+' ') + os.path.basename(f)[len(c)+1:-4], fill='black')
    S.save(f'{R}/sheets/{out}_{k//ROWS:02d}.jpg', quality=78)
print((len(codes)+ROWS-1)//ROWS, 'sheets')
