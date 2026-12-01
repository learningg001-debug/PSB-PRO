import {S3Client,PutObjectCommand,GetObjectCommand,DeleteObjectCommand} from '@aws-sdk/client-s3';
export function storage(){const {S3_ENDPOINT,S3_REGION,S3_BUCKET,S3_ACCESS_KEY_ID,S3_SECRET_ACCESS_KEY}=process.env;if(!S3_BUCKET||!S3_ACCESS_KEY_ID||!S3_SECRET_ACCESS_KEY)throw Error('Penyimpanan dokumen belum dikonfigurasi');return {bucket:S3_BUCKET,client:new S3Client({region:S3_REGION||'auto',...(S3_ENDPOINT?{endpoint:S3_ENDPOINT,forcePathStyle:true}:{}),credentials:{accessKeyId:S3_ACCESS_KEY_ID,secretAccessKey:S3_SECRET_ACCESS_KEY}})};}
export async function put(key,bytes,type){const {client,bucket}=storage();await client.send(new PutObjectCommand({Bucket:bucket,Key:key,Body:bytes,ContentType:type}));}
export async function get(key){const {client,bucket}=storage();return client.send(new GetObjectCommand({Bucket:bucket,Key:key}));}
export async function remove(key){const {client,bucket}=storage();await client.send(new DeleteObjectCommand({Bucket:bucket,Key:key}));}
