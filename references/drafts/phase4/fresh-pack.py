# The lead, Dec 14: makes the package for a fresh reviewer of the three picture sets of Phase 4 (files only, neutral names).
# It copies the three sheets byte for byte, writes the items table of each checklist as a list (the rows only: the id and
# the words; no other line of the checklist), and makes JPG copies (quality 95, no chroma subsampling) of the nine kept
# views and of the fourteen approved pictures at their full size, which only changes the file format. Nothing under
# references/ is changed. The lead does not look at the pictures; this script prints sizes and counts only.
from PIL import Image
import os, zipfile, re, shutil, hashlib
D='references/drafts/phase4/'; A='references/approved/creatures/'; F='out/work/fresh1/'; P=F+'pack/'
if os.path.exists(P): shutil.rmtree(P)
os.makedirs(P)
sets={1:('statue','S22',['S22-front-t1.png','S22-side-t2.png','S22-back-t2.png'],'ABCDE','Horror VR Game - Phase 4 Statue picture set v2 - 1600x1200.jpg','S'),
      2:('lamplighter','M47',['M47-front-t1.png','M47-side-t1.png','M47-back-t1.png'],'ABCDE','Horror VR Game - Phase 4 Lamplighter picture set - 1600x1200.jpg','M'),
      3:('listener','L7',['L7-front-t1.png','L7-side-t2.png','L7-back-t2.png'],'ABCD','Horror VR Game - Phase 4 Listener picture set - 1600x1083.jpg','L')}
z=zipfile.ZipFile(P+'full-size.zip','w',zipfile.ZIP_STORED)
tot=0
for n,(folder,code,kept,letters,sheet,pre) in sets.items():
    shutil.copyfile(D+folder+'/'+sheet, P+'sheet-%d.jpg'%n)
    lines=open(D+folder+'/CHECKLIST.md').read().split('\n')
    a=next(i for i,l in enumerate(lines) if l.startswith('## The items'))
    b=next(i for i,l in enumerate(lines) if i>a and l.startswith('## '))
    rows=[l for l in lines[a:b] if re.match(r'^\| *%s[0-9]+ *\|'%pre, l)]
    ids=[r.split('|')[1].strip() for r in rows]
    assert ids==[pre+str(i+1) for i in range(len(ids))], ids
    out=['# List %d'%n,'','Figure %d. Each item is one feature of the figure, in a few words, as its reference pictures show it.'%n,'','| Item | Feature |','| --- | --- |']+['| %s | %s |'%(r.split('|')[1].strip(), r.split('|')[2].strip()) for r in rows]
    txt='\n'.join(out)+'\n'
    for bad in ('Statue','Lamplighter','Listener','Horror','museum','kit','Brandon','approved','`'):
        assert bad.lower() not in txt.lower().replace('| l7 |','| - |'), (n,bad)
    open(P+'list-%d.md'%n,'w').write(txt)
    names=[('new-front',D+folder+'/'+kept[0]),('new-side',D+folder+'/'+kept[1]),('new-back',D+folder+'/'+kept[2])]+[('ref-'+L, A+code+'-'+L+'.png') for L in letters]
    for name,src in names:
        im=Image.open(src).convert('RGB'); tmp=F+'tmp.jpg'; im.save(tmp,'JPEG',quality=95,subsampling=0)
        z.write(tmp,'%d/%s.jpg'%(n,name)); tot+=os.path.getsize(tmp); os.remove(tmp)
    print('figure',n,':',len(rows),'items', ids[0],'to',ids[-1],';',len(names),'full-size files; list',len(txt),'letters')
z.close()
for f in sorted(os.listdir(P)):
    print(os.path.getsize(P+f), hashlib.sha256(open(P+f,'rb').read()).hexdigest()[:12], f)
print('entries in the zip:', len(zipfile.ZipFile(P+'full-size.zip').namelist()), '; bytes of the JPG copies:', tot)
