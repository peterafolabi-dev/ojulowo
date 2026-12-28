import {build} from '../lib/list.js';import * as store from '../lib/store.js';import {ours} from '../lib/auth.js';
const LIMIT=5000,hits=new Map();
const busy=ip=>{const n=Date.now(),h=(hits.get(ip)||[]).filter(t=>n-t<6e5);h.push(n);hits.set(ip,h);if(hits.size>5000)hits.clear();return h.length>8};
export default async function handler(req,res){res.setHeader('Cache-Control','no-store');
 try{if(req.method!=='POST')return res.status(405).json({error:'Not allowed.'});if(!req.headers.origin||!ours(req))return res.status(403).json({error:'Join from the website.'});if(!store.ready())return res.status(503).json({error:'The list is resting. Use email.'});
  if(req.body?.site)return res.status(201).json({place:1});if(busy(String(req.headers['x-forwarded-for']||'').split(',')[0]))return res.status(429).json({error:'Too many tries. Wait ten minutes.'});
  const o=build(req.body,Date.now()),old=await store.load(o.id);if(old)o.at=old.at;const n=await store.ids();if(!old&&n.length>=LIMIT)return res.status(503).json({error:'The list is full.'});await store.save(o);
  res.status(201).json({again:Boolean(old),place:old?null:n.length+1})}catch(e){res.status(e.status||500).json({error:e.status?e.message:'Something broke on our side. Try again.'})}}
