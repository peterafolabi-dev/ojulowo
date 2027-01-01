// Writing down a page: keeps the place, starts a new page when full.
function Flow(p,o={}){const X=o.X??18,W=o.W??210-X-18,E=X+W,bot=o.bot??272,top=o.top??24,C=o.C||'#1B1A18',G=o.G||'#66625B';const f={p,X,W,E,C,G,y:o.y??top,
 need(h){if(f.y+h>bot){p.page();o.onPage?.(p);f.y=top;return true}},
 gap(h){f.y+=h},
 head(t,s=13){f.need(s*.35+18);p.text(t,X,f.y+s*.35,{s,b:1,c:C});f.y+=s*.35+(o.hg??5)},
 para(t,a={}){if(!t)return;const s=a.s||10.5,lh=s*.3528*(a.lh||1.5),x=a.x??X,w=a.w??W;for(const l of Paper.make().wrap(t,w,s,a.b)){f.need(lh);p.text(l,x,f.y+s*.3,{s,b:a.b,c:a.c});f.y+=lh}f.y+=a.g??2},
 list(ts,a={}){for(const t of ts.filter(Boolean)){const s=a.s||10.5,lh=s*.3528*1.5,ls=p.wrap(t,W-6,s);f.need(Math.min(ls.length,2)*lh);p.rect(X,f.y+s*.3-2,1.8,1.8,C,.9);ls.forEach(l=>{f.need(lh);p.text(l,X+6,f.y+s*.3,{s});f.y+=lh});f.y+=1}f.y+=2},
 table(cols,rows,a={}){const hx=()=>{p.rect(X,f.y,W,8,a.hc||C);cols.forEach(c=>p.text(c.t,c.a==='right'?X+c.x-3:X+c.x+3,f.y+5.4,{s:9,b:1,c:'#FFFFFF',a:c.a}));f.y+=8};f.need(24);hx();for(const r of rows){const ls=cols.map((c,i)=>p.wrap(r[i]??'',c.w-5,9.8)),h=Math.max(...ls.map(l=>l.length))*4.8+4;if(f.need(h))hx();ls.forEach((l,i)=>l.forEach((t,j)=>p.text(t,cols[i].a==='right'?X+cols[i].x-3:X+cols[i].x+3,f.y+5.4+j*4.8,{s:9.8,a:cols[i].a})));f.y+=h;p.line(X,f.y,E,f.y,'#DEDBD4',.2)}f.y+=5},
 sign(x,w,img,r,name,sub){if(img){const h=Math.min(16,(w-6)/(r||3));p.img(img,x,f.y+17-h,h*(r||3),h)}p.line(x,f.y+18,x+w,f.y+18,'#1B1A18',.3);p.text(name||'',x,f.y+22.6,{s:9.5,b:1});if(sub)p.text(sub,x,f.y+27,{s:8.5,c:G})}};return f}
