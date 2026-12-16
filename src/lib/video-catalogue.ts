// Add a public Instagram Reel URL here. No HTML or script tags required.
// Optional title and cover should describe the actual video, not a substitute product.
type ReelInput = string | {url:string;title?:string;cover?:string;video?:string};
const links: readonly ReelInput[] = [
  'https://www.instagram.com/reel/DTzyvddDe3p/',
  'https://www.instagram.com/reel/DTm_HcDjYD8/',
  'https://www.instagram.com/reel/DgM55tTNlWy/',
];
export type CatalogueReel = {id:string;url:string;title:string;cover?:string;video?:string};
// Use a rights-cleared original MP4, not a temporary Instagram CDN URL.
function approvedVideo(value?:string):string|undefined {
  if(!value)return undefined;
  if(/^\/videos\/[A-Za-z0-9/_-]+\.mp4$/.test(value))return value;
  try{const u=new URL(value);if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&/^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(u.hostname)&&/^\/[A-Za-z0-9/_-]+\.mp4$/.test(u.pathname)&&!u.search&&!u.hash)return u.href;}catch{}
  return undefined;
}
export function normalizeReel(input:ReelInput):CatalogueReel|null {
  const item=typeof input==='string'?{url:input}:input;
  try {
    const url=new URL(item.url);
    if(url.protocol!=='https:'||!['www.instagram.com','instagram.com'].includes(url.hostname)||url.username||url.password||url.port)return null;
    const match=/^\/reel\/([A-Za-z0-9_-]{5,32})\/?$/.exec(url.pathname);
    if(!match)return null;
    const id=match[1];
    return {id,url:`https://www.instagram.com/reel/${id}/`,title:item.title?.trim()||'Furniture showcase',cover:item.cover&&/^\/images\/[A-Za-z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(item.cover)?item.cover:undefined,video:approvedVideo(item.video)};
  }catch{return null;}
}
export const catalogueReels:CatalogueReel[] = [...new Map(links.map(normalizeReel).filter((r):r is CatalogueReel=>r!==null).map(r=>[r.id,r])).values()];
