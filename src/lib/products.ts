import 'server-only';
import { databaseConfigured, db } from '@/lib/db';
import { products, type Product } from '@/lib/catalogue';
export async function getProducts(): Promise<Product[]> {
  if (!databaseConfigured()) return [...products];
  const rows = await db()`SELECT id,category,name,description,image,alt,gallery,specifications,price_kobo,featured FROM products WHERE published ORDER BY featured DESC,created_at DESC,id`;
  return rows.map(r => ({ id:r.id,category:r.category,name:r.name,description:r.description,image:r.image,alt:r.alt,gallery:r.gallery,specifications:r.specifications,priceKobo:r.price_kobo==null?null:Number(r.price_kobo),featured:r.featured }));
}
export async function getProduct(id:string) { return (await getProducts()).find(p=>p.id===id); }
