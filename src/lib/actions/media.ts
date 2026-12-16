'use server';
import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { uploadMedia,removeMedia,managedMedia } from '@/lib/storage';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
export async function uploadImage(f:FormData){await requireAdmin();try{const file=f.get('photo');if(!(file instanceof File))throw Error('Missing file');await uploadMedia(file)}catch{redirect('/admin?section=media&error=1')}revalidatePath('/admin');redirect('/admin?section=media&ok=1')}
export async function deleteImage(f:FormData){await requireAdmin();try{const key=String(f.get('key')??'');if(f.get('confirm')!=='on')throw Error('Confirm deletion');const asset=(await managedMedia()).find(x=>x.object_key===key);if(!asset)throw Error('Missing asset');const rows=await db()`SELECT id FROM products WHERE image=${asset.url} OR gallery ? ${asset.url} LIMIT 1`;if(rows.length)throw Error('Image in use');await removeMedia(key)}catch{redirect('/admin?section=media&error=1')}revalidatePath('/admin');redirect('/admin?section=media&ok=1')}
