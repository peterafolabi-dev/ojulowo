import {number,view,claim} from '../lib/passport.js';import * as store from '../lib/store.js';import {ours} from '../lib/auth.js';
const tries=new Map(),busy=k=>{const n=Date.now(),h=(tries.get(k)||[]).filter(t=>n-t<6e5);h.push(n);if(tries.size>5000)tries.clear();tries.set(k,h);return h.length>8};
/** GET ?c= shows a passport. POST changes the owner, with the secret code from the card. */
export default async function handler(req,res){res.setHeader('Cache-Control','no-store');
 try{if(!store.ready())return res.status(503).json({error:'Passports are resting. Try again later.'});const post=req.method==='POST',id=number(post?req.body?.c:req.query.c);if(!post&&req.method!=='GET')return res.status(405).json({error:'Not allowed.'});
  if(post&&(!req.headers.origin||!ours(req)))return res.status(403).json({error:'Not from here.'});if(!id)return res.status(400).json({error:'That is not an Ojulowo number. It looks like OJ-ABCD-2345.'});
  if(post&&busy(id+String(req.headers['x-forwarded-for']||'').split(',')[0]))return res.status(429).json({error:'Too many tries. Wait ten minutes.'});
  const p=await store.loadPiece(id);if(!p)return res.status(404).json({error:'No Ojulowo piece has this number.'});if(!post)return res.json({piece:view(p)});
  const n=claim(p,req.body,Date.now());await store.savePiece(n.piece);res.json({piece:view(n.piece),key:n.key})}catch(e){res.status(e.status||500).json({error:e.status?e.message:'Something broke on our side. Try again.'})}}
