import {report} from '../lib/list.js';import * as store from '../lib/store.js';import {login,token,valid,cookie,ours} from '../lib/auth.js';
export default async function handler(req,res){res.setHeader('Cache-Control','no-store');
 try{const b=req.body||{};if(req.method!=='GET'&&!ours(req))return res.status(403).json({error:'Not from here.'});
  if(req.method==='POST'&&b.password!==undefined){if((process.env.OWNER_PASSWORD||'').length<10)return res.status(503).json({error:'No password has been set yet. Add OWNER_PASSWORD in Vercel.'});await new Promise(r=>setTimeout(r,700));if(!login(b.password))return res.status(401).json({error:'That is not the password.'});res.setHeader('Set-Cookie',`oj=${token()}; HttpOnly; Secure; SameSite=Strict; Path=/api/owner; Max-Age=28800`);return res.json({ok:true})}
  if(!valid(cookie(req)))return res.status(401).json({error:'Log in first.'});
  if(req.method==='POST'&&b.remove){await store.remove(b.remove);return res.json({ok:true})}
  const list=await store.all();res.json({list,report:report(list)})}catch(e){res.status(e.status||500).json({error:'Something broke. Try again.'})}}
