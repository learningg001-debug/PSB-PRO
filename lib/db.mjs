import postgres from 'postgres';
import {schema} from './schema.mjs';
let sql,ready;
export async function db(){if(!process.env.DATABASE_URL)throw Error('Database belum dikonfigurasi');if(!sql)sql=postgres(process.env.DATABASE_URL,{ssl:'require',max:5,prepare:false,idle_timeout:20,connect_timeout:10});if(!ready)ready=sql.begin(async tx=>{await tx`SELECT pg_advisory_xact_lock(183725901)`;await tx.unsafe(schema);}).catch(e=>{ready=null;throw e;});await ready;return sql;}
export async function audit(tx,a,action,target=null){await tx`INSERT INTO audit_logs(school_id,actor_id,action,target_id) VALUES(${a.school_id},${a.id},${action},${target})`;}
