import {put,get,list,del} from '@vercel/blob';
/** Each person is one small file in a private store. Nobody can open it from outside. */
export const ready=()=>Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const at=id=>`list/${id}.json`,ok=id=>/^[0-9a-f]{32}$/.test(id||''),opt={access:'private',contentType:'application/json',addRandomSuffix:false,allowOverwrite:true};
export const save=o=>put(at(o.id),JSON.stringify(o),opt);
export async function load(id){if(!ok(id))return null;const r=await get(at(id),{access:'private',useCache:false}).catch(()=>null);return r?.stream?new Response(r.stream).json():null}
export async function ids(){let cursor,out=[];do{const r=await list({prefix:'list/',limit:1000,cursor});out.push(...r.blobs.map(b=>b.pathname.slice(5,-5)));cursor=r.hasMore?r.cursor:null}while(cursor);return out}
export const all=async()=>(await Promise.all((await ids()).map(load))).filter(Boolean).sort((a,b)=>a.at-b.at);
export const remove=id=>ok(id)?del(at(id)):null;
