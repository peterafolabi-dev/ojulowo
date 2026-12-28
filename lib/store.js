import {put,get,list,del} from '@vercel/blob';
/** Each person is one small file in a private store. Nobody can open it from outside. */
export const ready=()=>Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const at=id=>`list/${id}.json`,ok=id=>/^[0-9a-f]{32}$/.test(id||''),opt={access:'private',contentType:'application/json',addRandomSuffix:false,allowOverwrite:true};
export const save=o=>put(at(o.id),JSON.stringify(o),opt);
export async function load(id){if(!ok(id))return null;const r=await get(at(id),{access:'private',useCache:false}).catch(()=>null);return r?.stream?new Response(r.stream).json():null}
export async function ids(){let cursor,out=[];do{const r=await list({prefix:'list/',limit:1000,cursor});out.push(...r.blobs.map(b=>b.pathname.slice(5,-5)));cursor=r.hasMore?r.cursor:null}while(cursor);return out}
export const all=async()=>(await Promise.all((await ids()).map(load))).filter(Boolean).sort((a,b)=>a.at-b.at);
export const remove=id=>ok(id)?del(at(id)):null;
const pat=id=>`pieces/${id}.json`,fine=id=>/^OJ-[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(id||'');
export const savePiece=p=>put(pat(p.id),JSON.stringify(p),opt);
export async function loadPiece(id){if(!fine(id))return null;const r=await get(pat(id),{access:'private',useCache:false}).catch(()=>null);return r?.stream?new Response(r.stream).json():null}
export async function pieces(){const{blobs}=await list({prefix:'pieces/',limit:1000});return(await Promise.all(blobs.map(b=>loadPiece(b.pathname.slice(7,-5))))).filter(Boolean).sort((a,b)=>b.at-a.at)}
const J=async k=>{const r=await get(k,{access:'private',useCache:false}).catch(()=>null);return r?.stream?new Response(r.stream).json():null},HEX=/^[0-9a-f]{24}$/;
export const saveItem=i=>put(`shop/${i.id}.json`,JSON.stringify(i),opt),loadItem=id=>HEX.test(id||'')?J(`shop/${id}.json`):null,removeItem=async i=>{await del(`shop/${i.id}.json`);for(const p of i.photos)await del(`photos/${p}.jpg`)};
export async function items(){const{blobs}=await list({prefix:'shop/',limit:500});return(await Promise.all(blobs.map(b=>J(b.pathname)))).filter(Boolean).sort((a,b)=>b.at-a.at)}
export const savePhoto=(id,d)=>put(`photos/${id}.jpg`,d,{...opt,contentType:'image/jpeg'}),loadPhoto=async id=>{if(!HEX.test(id||''))return null;const r=await get(`photos/${id}.jpg`,{access:'private'}).catch(()=>null);return r?.stream?Buffer.from(await new Response(r.stream).arrayBuffer()):null};
export const settings=async()=>(await J('settings.json'))||{},saveSettings=s=>put('settings.json',JSON.stringify(s),opt);
