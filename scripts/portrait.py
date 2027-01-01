"""Regenerates src/data/portrait.json from the photo.

pip install numpy pillow scipy
python scripts/portrait.py src/assets/alex.jpg src/data/portrait.json
"""
import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as N
im=Image.open(sys.argv[1]).convert('RGB').crop((470,0,1179,790))
a=np.asarray(im).astype(float); L=a@[.299,.587,.114]
m=N.gaussian_filter(L,1.5)<118
m=N.binary_closing(m,iterations=4)
l,n=N.label(m); s=N.sum(m,l,range(1,n+1)); m=l==(np.argmax(s)+1); m=N.binary_fill_holes(m)
W=170; H=round(W*a.shape[0]/a.shape[1])
# lift local contrast so the eyes, nose and beard stay readable
fl=np.where(m,L,0); near=N.gaussian_filter(fl,45)/np.maximum(N.gaussian_filter(m.astype(float),45),.05)
L=L*.55+(N.gaussian_filter(L,2)-near)*1.5+60
g=Image.fromarray(np.clip(L,0,255).astype('uint8')).resize((W,H),Image.LANCZOS)
mk=np.asarray(Image.fromarray((m*255).astype('uint8')).resize((W,H)))>128
g=np.asarray(g).astype(float); v=g[mk]; lo,hi=np.percentile(v,[4,98.5]); b=np.clip((g-lo)/(hi-lo),0,1)**.9
segs=[]
for y in range(0,H-2,2):
    fade=min(1,(H-y)/40)
    x=0
    while x<W:
        if mk[y,x]:
            n=int(round(1+b[y,x]*5)); n2=0
            while n2<n and x+n2<W and mk[y,x+n2]: n2+=1
            q=b[y,x:x+n2].mean()*fade; segs+=[x,y,n2,int(round(q*9))]; x+=n2+1
        else: x+=1
json.dump({"w":W,"h":H,"segments":segs},open(sys.argv[2],'w'),separators=(',',':'))
