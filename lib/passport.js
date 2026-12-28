import {randomBytes,createHash,timingSafeEqual} from 'node:crypto';
/** Each piece has a public number on its tag and a secret code on the card inside the box.
 *  A copied tag shows who the real owner is. Only the person holding the secret code can change that. */
const AZ='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',word=n=>[...randomBytes(n)].map(b=>AZ[b%32]).join('');
export const KINDS=['Necklace','Ring','Bracelet','Watch','Earrings','Other'],METALS=['Sterling silver (925)','Silver plated','Gold plated','Solid gold','Stainless steel','Brass','Other'];
const fail=(m,s=400)=>{throw Object.assign(new Error(m),{status:s})},clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
export const number=v=>{const t=String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^OJ(?=.{8}$)/,'');return/^[A-HJ-NP-Z2-9]{8}$/.test(t)?`OJ-${t.slice(0,4)}-${t.slice(4)}`:null};
const tidy=k=>String(k||'').toUpperCase().replace(/[^A-Z0-9]/g,''),hash=(id,k)=>createHash('sha256').update(`${id}:${tidy(k)}`).digest('hex');
const secret=()=>{const k=word(10);return k.slice(0,5)+'-'+k.slice(5)},right=(p,k)=>tidy(k).length==10&&timingSafeEqual(Buffer.from(hash(p.id,k),'hex'),Buffer.from(p.key,'hex'));
export function create(b,now){const name=clean(b?.name,40),tested=clean(b?.tested,140);if(name.length<2)fail('Give the piece a name.');if(!KINDS.includes(b.kind))fail('Choose what it is.');if(!METALS.includes(b.metal))fail('Choose what it is made of.');if(tested.length<8)fail('Say how you know what it is made of. That is the whole brand.');const id=`OJ-${word(4)}-${word(4)}`,key=secret();
 return{piece:{id,at:now,name,kind:b.kind,metal:b.metal,tested,note:clean(b.note,140),state:'ours',owner:'',key:hash(id,key),past:[]},key}}
/** The first owner, or the next one. The old secret stops working and a new one is given. */
export function claim(p,b,now){if(p.state=='cancelled')fail('This number was cancelled. Write to us.',410);if(!right(p,b?.key))fail('That is not the code on the card.',403);const owner=clean(b.name,24);if(owner.length<2)fail('Tell us the name to put on it.');const key=secret();return{piece:{...p,state:'owned',owner,key:hash(p.id,key),past:[...p.past,{owner,at:now}].slice(-20)},key}}
export function renew(p){if(p.state!='ours')fail('This piece already belongs to somebody.');const key=secret();return{piece:{...p,key:hash(p.id,key)},key}}
/** What the world may see. Never the secret, not even its fingerprint. */
export const view=({id,at,name,kind,metal,tested,note,state,owner,past})=>({id,at,name,kind,metal,tested,note,state,owner,since:past.at(-1)?.at||null,hands:past.length});
