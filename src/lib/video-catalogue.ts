// Add a public Instagram post or Reel URL here. No HTML or script tags required.
// Optional title and cover should describe the actual video, not a substitute product.
type ReelInput = string | {url:string;title?:string;cover?:string;video?:string};
const links: readonly ReelInput[] = [
  // Christmas campaign — keep these first.
  {url:'https://www.instagram.com/p/DTm_HcDjYD8/',title:'Christmas collection'},
  {url:'https://www.instagram.com/p/DREwDdmDWcr/',title:'Christmas collection'},
  {url:'https://www.instagram.com/p/DOQX5argoOr/',title:'Christmas collection'},
  {url:'https://www.instagram.com/p/DQuAGZHjR6v/',title:'Christmas collection'},
  {url:'https://www.instagram.com/p/DTzyvddDe3p/',title:'Christmas collection'},
  {url:'https://www.instagram.com/p/DRUVCNIjQWj/',title:'Christmas collection'},
  // More interior products.
  'https://www.instagram.com/p/DgFNBCLN_6c/',
  'https://www.instagram.com/p/DeJrj8WNneN/',
  'https://www.instagram.com/p/Dd8qwvTN6H7/',
  'https://www.instagram.com/p/Dft27-yNtBc/',
  'https://www.instagram.com/p/DgkEv6Eigu6/',
  'https://www.instagram.com/p/DgZtgZCtjkM/',
  'https://www.instagram.com/p/DgM55tTNlWy/',
  'https://www.instagram.com/p/DRPVs8BDeQj/',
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
    const match=/^\/(p|reel)\/([A-Za-z0-9_-]{5,32})\/?$/.exec(url.pathname);
    if(!match)return null;
    const [,kind,id]=match;
    return {id,url:`https://www.instagram.com/${kind}/${id}/`,title:item.title?.trim()||'Interior showcase',cover:item.cover&&/^\/images\/[A-Za-z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(item.cover)?item.cover:undefined,video:approvedVideo(item.video)};
  }catch{return null;}
}
export const catalogueReels:CatalogueReel[] = [...new Map(links.map(normalizeReel).filter((r):r is CatalogueReel=>r!==null).map(r=>[r.id,r])).values()];
