const names=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','utm_source_platform'] as const;
export const campaignKeys=names;
export function campaignValue(value:unknown,max=80):string {return typeof value==='string'&&value.length<=max&&/^[a-zA-Z0-9_-]+$/.test(value)?value:'';}
export function campaignParams(query:URLSearchParams) {
 const result=new URLSearchParams();
 for(const key of names){const value=campaignValue(query.get(key),key==='utm_source'?40:80);if(value)result.set(key,value);}
 return result;
}
export function campaignReference(query:URLSearchParams) {
 const source=campaignValue(query.get('utm_source'),40);
 const campaign=campaignValue(query.get('utm_campaign'));
 return source||campaign?`Ad source: ${source||'website'}; Campaign: ${campaign||'unspecified'}`:'';
}
