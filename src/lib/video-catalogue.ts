// Add a public Instagram Reel URL here. No HTML or script tags required.
// Optional title and cover should describe the actual video, not a substitute product.
type ReelInput = string | {url:string;title?:string;cover?:string};
const links: readonly ReelInput[] = [
  'https://www.instagram.com/reel/DTzyvddDe3p/',
  'https://www.instagram.com/reel/DTm_HcDjYD8/',
  'https://www.instagram.com/reel/DgM55tTNlWy/',
];
export type CatalogueReel = {id:string;url:string;title:string;cover?:string};
export function normalizeReel(input:ReelInput):CatalogueReel|null {
  const item=typeof input==='string'?{url:input}:input;
  try {
    const url=new URL(item.url);
    if(url.protocol!=='https:'||!['www.instagram.com','instagram.com'].includes(url.hostname)||url.username||url.password||url.port)return null;
    const match=/^\/reel\/([A-Za-z0-9_-]{5,32})\/?$/.exec(url.pathname);
    if(!match)return null;
    const id=match[1];
    return {id,url:`https://www.instagram.com/reel/${id}/`,title:item.title?.trim()||'Furniture showcase',cover:item.cover&&/^\/images\/[A-Za-z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(item.cover)?item.cover:undefined};
  }catch{return null;}
}
export const catalogueReels:CatalogueReel[] = [...new Map(links.map(normalizeReel).filter((r):r is CatalogueReel=>r!==null).map(r=>[r.id,r])).values()];
