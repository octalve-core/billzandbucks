import 'server-only';
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db,databaseConfigured } from '@/lib/db';
const key='bb_admin';
const digest=(s:string)=>createHash('sha256').update(s).digest('hex');
export function authConfigured(){return databaseConfigured() && /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(process.env.ADMIN_PASSWORD_HASH??'');}
export function passwordMatches(password:string){
 const [salt,expected]=(process.env.ADMIN_PASSWORD_HASH??'').split(':');
 return authConfigured()&&password.length<=256&&timingSafeEqual(scryptSync(password,salt,64),Buffer.from(expected,'hex'));
}
export async function permit(key:string,max:number){
 const [r]=await db()`INSERT INTO rate_limits(key,window_start,count) VALUES(${key},now(),1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN rate_limits.window_start<now()-interval '15 minutes' THEN 1 ELSE LEAST(rate_limits.count+1,1000000) END,window_start=CASE WHEN rate_limits.window_start<now()-interval '15 minutes' THEN now() ELSE rate_limits.window_start END RETURNING count`;return Number(r.count)<=max;
}
export async function createSession(){
 const token=randomBytes(32).toString('hex');await db()`INSERT INTO admin_sessions(token_hash,expires_at) VALUES(${digest(token)},now()+interval '8 hours')`;
 (await cookies()).set(key,token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:28800});
}
export async function isAdmin(){
 if(!authConfigured())return false;const token=(await cookies()).get(key)?.value;
 if(!token||! /^[a-f0-9]{64}$/.test(token))return false;
 return (await db()`SELECT 1 FROM admin_sessions WHERE token_hash=${digest(token)} AND expires_at>now()`).length===1;
}
export async function requireAdmin(){if(!(await isAdmin()))redirect('/admin/login');}
export async function endSession(){const token=(await cookies()).get(key)?.value;if(token&&databaseConfigured())await db()`DELETE FROM admin_sessions WHERE token_hash=${digest(token)}`;(await cookies()).delete(key);}
