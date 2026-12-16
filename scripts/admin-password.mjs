import { randomBytes,scryptSync } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
const rl=createInterface({input:process.stdin,output:process.stdout});
const password=await rl.question('Enter a unique high-entropy admin password (visible in this terminal): ');rl.close();
if(password.length<20){console.error('Use at least 20 characters.');process.exit(1)}
const salt=randomBytes(16).toString('hex');console.log(salt+':'+scryptSync(password,salt,64).toString('hex'));
