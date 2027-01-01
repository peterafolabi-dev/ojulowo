# python3 dispfont.py folder... : the brand's own headline font, as a plain file the PDF can use (pdf-d.ttf)
import sys,re,os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
T='/home/claude/tools/'
for s in sys.argv[1:]:
    st=open(T+s+'/style.css').read();bs=open(T+s+'/base.css').read();al=st+bs
    faces=[(m.group(1).strip('"\' '),m.group(0)) for m in re.finditer(r'@font-face\{font-family:([^;]+);[^}]*\}',al)]
    rule=''.join(re.findall(r'(?:^|\})((?:h1|h1,h2[^{]*)\{[^}]*\})',st,re.M));fam=re.search(r'font-family:([^,;}]+)',rule);w=re.search(r'font-weight:(\d+)',rule)
    fam=fam.group(1).strip() if fam else next(f for f,_ in faces if f not in('Naira','PaperFont','PaperDisplay'));w=int(w.group(1)) if w else 700
    c=[x for f,x in faces if f==fam];it=s=='save-our-day';x=next((i for i in c if ('italic' in i)==it),c[0]);f=re.search(r'url\(([^)]+)\)',x).group(1)
    t=TTFont(T+s+'/'+f);t.flavor=None
    if 'fvar' in t:
        L={a.axisTag:a.defaultValue for a in t['fvar'].axes}
        for a in t['fvar'].axes:
            if a.axisTag=='wght':L['wght']=max(a.minValue,min(a.maxValue,w))
            if a.axisTag=='opsz':L['opsz']=min(a.maxValue,40)
        t=inst(t,L)
    t.save(T+s+'/pdf-d.ttf');print(s,fam,w,f,os.path.getsize(T+s+'/pdf-d.ttf')//1024,'KB')
    if 'PaperDisplay' not in bs:open(T+s+'/base.css','a').write('\n@font-face{font-family:PaperDisplay;src:url(pdf-d.ttf);font-weight:100 900}')
    sw=open(T+s+'/sw.js').read()
    if 'pdf-d.ttf' not in sw:open(T+s+'/sw.js','w').write(sw.replace("'pdf-r.ttf'","'pdf-r.ttf','pdf-d.ttf'",1))
    a=open(T+s+'/app.js').read()
    if 'PAPER_D' not in a:open(T+s+'/app.js','w').write(a.replace('\n','\nglobalThis.PAPER_D=15;\n',1))
