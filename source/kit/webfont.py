# python3 webfont.py <fontsource package> <latin file suffix> <out name>: small web font plus a drawn Naira sign
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
pk,suf,out=sys.argv[1:4];S=f'/home/claude/brands/node_modules/@fontsource-variable/{pk}/files/{pk}-latin-{suf}-normal.woff2'
def sub(t,u):
    o=subset.Options();o.layout_features=['kern','liga','tnum','lnum'];o.notdef_outline=True;s=subset.Subsetter(o);s.populate(unicodes=u);s.subset(t);return t
t=TTFont(S);sub(t,list(range(0x20,0x7f))+list(range(0xa0,0x100))+[0x2013,0x2018,0x2019,0x201c,0x201d,0x2026]);t.flavor='woff2';t.save(out+'.woff2')
for w in(400,700):
    t=sub(TTFont(S),[0x4e]);t=inst(t,{'wght':w});g=t.getBestCmap()[0x4e];gs=t.getGlyphSet();pen=TTGlyphPen(gs);gs[g].draw(pen)
    W=t['hmtx'][g][0];H=t['glyf'][g].yMax;b=H*(.075 if w==400 else .095)
    for y in(.58,.34):
        y0=H*y;p=[(int(W*.01),int(y0)),(int(W*.01),int(y0+b)),(int(W*.99),int(y0+b)),(int(W*.99),int(y0))];pen.moveTo(p[0]);[pen.lineTo(q) for q in p[1:]];pen.closePath()
    t['glyf'][g]=pen.glyph()
    for c in t['cmap'].tables:c.cmap={0x20a6:g}
    t.flavor='woff2';t.save(f'naira-{w}-{out}.woff2')
