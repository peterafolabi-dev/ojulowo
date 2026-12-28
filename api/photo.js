import {loadPhoto} from '../lib/store.js';
export default async function handler(req,res){const d=await loadPhoto(req.query.i).catch(()=>null);if(!d){res.setHeader('Cache-Control','no-store');return res.status(404).json({error:'No such photo.'})}res.setHeader('Content-Type','image/jpeg');res.setHeader('Cache-Control','public, max-age=31536000, immutable');res.end(d)}
