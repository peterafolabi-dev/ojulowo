import {createHash} from 'node:crypto';
/** The rules of the waiting list. */
export const WANT=['Odò, the river','Oòrùn, the sun','Adé, the crown','One with my own mark'],NEXT=['Rings','Bracelets','Watches','Earrings','Perfume','Clothes'];
const fail=m=>{throw Object.assign(new Error(m),{status:400})},clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
export function contact(v){const t=clean(v,120);if(t.includes('@')){if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t))fail('Check the email address.');return t.toLowerCase()}let d=t.replace(/[\s().-]/g,'');if(/^0[789][01]\d{8}$/.test(d))d='+234'+d.slice(1);else if(/^234\d{10}$/.test(d))d='+'+d;if(!/^\+\d{8,15}$/.test(d))fail('Put a WhatsApp number like 0803 123 4567, or an email.');return d}
/** One contact is one place on the list. Joining twice updates the first one. */
export const idOf=c=>createHash('sha256').update('ojulowo:'+c).digest('hex').slice(0,32);
export function build(b,now){const name=clean(b?.name,60);if(name.length<2)fail('Tell us your name.');const c=contact(b.contact);if(!WANT.includes(b.want)||!NEXT.includes(b.next))fail('Choose from the list.');const mark=/^\d-\d-\d-[0-9a-f]{0,36}(-p)?$/.test(b.mark||'')?b.mark:'';return{id:idOf(c),at:now,name,contact:c,want:b.want,next:b.next,mark,back:clean(b.back,28)}}
export const report=l=>({total:l.length,want:Object.fromEntries(WANT.map(k=>[k,l.filter(x=>x.want==k).length])),next:Object.fromEntries(NEXT.map(k=>[k,l.filter(x=>x.next==k).length]))});
