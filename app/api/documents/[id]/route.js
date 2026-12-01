import {db} from '../../../../lib/db.mjs';
import {currentUser} from '../../../../lib/auth.mjs';
import {staff} from '../../../../lib/domain.mjs';
import {get} from '../../../../lib/storage.mjs';
export const runtime='nodejs';
export async function GET(_req,{params}){const a=await currentUser(),{id}=await params;if(!a)return new Response('Unauthorized',{status:401});if(!/^[a-f0-9-]{36}$/i.test(id))return new Response('Not found',{status:404});const q=await db();const [d]=await q`SELECT d.object_key,d.filename,d.content_type FROM documents d JOIN applications r ON r.school_id=d.school_id AND r.id=d.application_id WHERE d.school_id=${a.school_id} AND d.id=${id} AND (${staff(a)} OR r.owner_id=${a.id})`;if(!d)return new Response('Not found',{status:404});try{const obj=await get(d.object_key);return new Response(await obj.Body.transformToByteArray(),{headers:{'content-type':'application/octet-stream','content-disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(d.filename),'cache-control':'private, no-store','x-content-type-options':'nosniff'}});}catch{return new Response('Dokumen tidak tersedia',{status:503});}}
