import {KINDS,METALS} from './passport.js';import {contact} from './list.js';
/** Things on sale. The owner adds them from a phone. Orders happen on WhatsApp, so no money passes through the site. */
const fail=m=>{throw Object.assign(new Error(m),{status:400})},clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,n),whole=(v,a,b,m)=>{const n=Number(v);if(!Number.isInteger(n)||n<a||n>b)fail(m);return n};
export const price=v=>whole(v,100,50000000,'Put the price in naira, numbers only.'),left=v=>whole(v,0,999,'How many are left? Use a number.');
export function build(b,{id,now}){const name=clean(b?.name,40),text=clean(b?.text,300);if(name.length<2)fail('Give it a name.');if(!KINDS.includes(b.kind))fail('Choose what it is.');if(!METALS.includes(b.metal))fail('Choose what it is made of.');const photos=[...new Set(b.photos||[])].filter(p=>/^[0-9a-f]{24}$/.test(p)).slice(0,4);if(!photos.length)fail('Add at least one photo of the real piece.');return{id,at:now,name,kind:b.kind,metal:b.metal,text,price:price(b.price),left:left(b.left),photos,hidden:false}}
export function change(i,b){const o={...i};if('price'in b)o.price=price(b.price);if('left'in b)o.left=left(b.left);if('hidden'in b)o.hidden=Boolean(b.hidden);return o}
/** A photo must really be a JPEG, and small enough to load on slow data. */
export function photo(b64){const d=Buffer.from(String(b64||'').replace(/^data:image\/jpeg;base64,/,''),'base64');if(d.length<200||d[0]!==0xff||d[1]!==0xd8||d[2]!==0xff)fail('That is not a photo we can use.');if(d.length>1500000)fail('That photo is too big.');return d}
export function phone(v){if(!clean(v,30))return'';const c=contact(v);if(!c.startsWith('+'))fail('Put a WhatsApp number.');return c}
export const seen=l=>l.filter(i=>!i.hidden).map(({hidden,...i})=>i);
