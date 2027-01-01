import sys
fam,out=sys.argv[1:3];c=open('/home/claude/tools/kit/base.css').read()
c=c.replace('font-family:Onest;src:url(onest.woff2)',f'font-family:{fam};src:url({out}.woff2)').replace('naira-400.woff2',f'naira-400-{out}.woff2').replace('naira-700.woff2',f'naira-700-{out}.woff2').replace('Naira,Onest',f'Naira,{fam}')
print(c+"@font-face{font-family:PaperFont;src:url(pdf-r.ttf);font-weight:400}@font-face{font-family:PaperFont;src:url(pdf-b.ttf);font-weight:700}")
