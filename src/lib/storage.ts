import 'server-only';
import { S3Client,ListObjectsV2Command,PutObjectCommand,DeleteObjectCommand,HeadObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
export const maxUpload=700000;
export const storageLimit=()=>{const n=Number(process.env.R2_STORAGE_LIMIT_BYTES);return Number.isSafeInteger(n)&&n>0?Math.min(n,9000000000):9000000000};
function publicBase(){try{const u=new URL(process.env.R2_PUBLIC_BASE_URL??'');return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.pathname==='/'&&!u.search&&!u.hash?u.origin:''}catch{return ''}}
export function storageConfigured(){return Boolean(publicBase()&&process.env.R2_ACCOUNT_ID&&process.env.R2_ACCESS_KEY_ID&&process.env.R2_SECRET_ACCESS_KEY&&process.env.R2_BUCKET)}
function client(){if(!storageConfigured())throw Error('Storage not configured');return new S3Client({region:'auto',maxAttempts:2,endpoint:'https://'+process.env.R2_ACCOUNT_ID+'.r2.cloudflarestorage.com',credentials:{accessKeyId:process.env.R2_ACCESS_KEY_ID!,secretAccessKey:process.env.R2_SECRET_ACCESS_KEY!}})}
const keyPattern=/^products\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\.webp$/;
export function imageAllowed(v:string){return /^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(v)||Boolean(publicBase()&&v.startsWith(publicBase()+'/')&&keyPattern.test(v.slice(publicBase().length+1)))}
// Check actual storage metadata, not merely the shape of a submitted URL.
export async function validateProductImages(images:readonly string[]){
 const base=publicBase();
 const keys=new Set<string>();
 for(const url of images){
  if(!imageAllowed(url))throw Error('Invalid image');
  if(base&&url.startsWith(base+'/'))keys.add(url.slice(base.length+1));
 }
 if(!keys.size)return;
 const s=client();
 try{
  await Promise.all([...keys].map(async Key=>{
   const result=await s.send(new HeadObjectCommand({Bucket:process.env.R2_BUCKET,Key}),{abortSignal:AbortSignal.timeout(7000)});
   if(result.ContentType!=='image/webp'||typeof result.ContentLength!=='number'||result.ContentLength<=0||result.ContentLength>maxUpload)throw Error('Invalid stored image');
  }));
 }finally{s.destroy()}
}
export async function inventory(){const s=client();let token:string|undefined;let bytes=0,count=0;const seen=new Set<string>();const media:{object_key:string;url:string;filename:string;state:'ready';bytes:number}[]=[];try{do{const r=await s.send(new ListObjectsV2Command({Bucket:process.env.R2_BUCKET,ContinuationToken:token}),{abortSignal:AbortSignal.timeout(10000)});for(const o of r.Contents??[]){bytes+=o.Size??0;count++;if(o.Key&&keyPattern.test(o.Key))media.push({object_key:o.Key,url:publicBase()+'/'+o.Key,filename:o.Key.split('/')[1],state:'ready',bytes:o.Size??0})}token=r.IsTruncated?r.NextContinuationToken:undefined;if(r.IsTruncated&&(!token||seen.has(token)))throw Error('Incomplete inventory');if(token)seen.add(token)}while(token);return {bytes,count,media}}finally{s.destroy()}}
export async function managedMedia(){return (await inventory()).media}
export async function uploadMedia(file:File){if(!file.size||file.size>maxUpload||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Invalid file');const image=sharp(Buffer.from(await file.arrayBuffer()),{limitInputPixels:24000000,failOn:'error'});const meta=await image.metadata();if(!['jpeg','png','webp'].includes(meta.format??'')||(meta.pages??1)>1)throw Error('Invalid image');const data=await image.rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).webp({quality:78}).toBuffer();if(data.length>maxUpload)throw Error('Image too large');const usage=await inventory();if(usage.bytes+data.length>storageLimit())throw Error('Storage limit');const s=client();try{await s.send(new PutObjectCommand({Bucket:process.env.R2_BUCKET,Key:'products/'+randomUUID()+'.webp',Body:data,ContentType:'image/webp',CacheControl:'public, max-age=31536000, immutable'}),{abortSignal:AbortSignal.timeout(10000)})}finally{s.destroy()}}
export async function removeMedia(key:string){if(!keyPattern.test(key))throw Error('Invalid key');const s=client();try{await s.send(new DeleteObjectCommand({Bucket:process.env.R2_BUCKET,Key:key}),{abortSignal:AbortSignal.timeout(10000)})}finally{s.destroy()}}
