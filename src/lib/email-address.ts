// undefined = omitted, null = invalid. Do not silently truncate addresses.
export function parseEmail(value:unknown):string|undefined|null {
 if(value==null||value==='')return undefined;
 if(typeof value!=='string')return null;
 const address=value.trim();
 if(!address)return undefined;
 if(address.length>254||/[\r\n]/.test(value))return null;
 const parts=address.split('@');
 if(parts.length!==2)return null;
 const [local,domain]=parts;
 if(!local||local.length>64||!(/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/).test(local)||local.startsWith('.')||local.endsWith('.')||local.includes('..'))return null;
 if(!/^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/.test(domain))return null;
 return local+'@'+domain.toLowerCase();
}
