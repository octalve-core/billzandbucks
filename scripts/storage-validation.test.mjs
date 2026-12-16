import assert from 'node:assert/strict';
import {test} from 'node:test';
import { S3Client, HeadObjectCommand, ListObjectsV2Command } from '@aws-sdk/client-s3';
import {validateProductImages,inventory} from '../src/lib/storage.ts';
test('managed image validation rejects nonexistent or invalid remote assets and repeated inventory tokens',async t=>{
 const env={R2_PUBLIC_BASE_URL:'https://images.example.test',R2_ACCOUNT_ID:'fixture',R2_BUCKET:'fixture',R2_ACCESS_KEY_ID:'fake',R2_SECRET_ACCESS_KEY:'fake'};
 const prior=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));
 Object.assign(process.env,env);
 const key='products/12345678-1234-1234-1234-123456789abc.webp';
 const url=env.R2_PUBLIC_BASE_URL+'/'+key;
 let heads=0;let list=0;let metadata={ContentType:'image/webp',ContentLength:100};
 t.mock.method(S3Client.prototype,'send',async cmd=>{
  if(cmd instanceof HeadObjectCommand){heads++;assert.equal(cmd.input.Key,key);if(!metadata)throw Error('Missing asset');return metadata}
  if(cmd instanceof ListObjectsV2Command){list++;return {Contents:[],IsTruncated:true,NextContinuationToken:'repeat'}}
  throw Error('Unexpected remote operation');
 });
 try{
  await validateProductImages(['/images/living.webp']);
  assert.equal(heads,0);
  await validateProductImages([url,url]);
  assert.equal(heads,1);
  await assert.rejects(validateProductImages(['https://other.example.test/'+key]));
  await assert.rejects(validateProductImages([env.R2_PUBLIC_BASE_URL+'/products/------------------------------------.webp']));
  metadata=null;await assert.rejects(validateProductImages([url]));
  metadata={ContentType:'image/jpeg',ContentLength:100};await assert.rejects(validateProductImages([url]));
  metadata={ContentType:'image/webp',ContentLength:700001};await assert.rejects(validateProductImages([url]));
  await assert.rejects(inventory(),/Incomplete inventory/);
  assert.equal(list,2);
 }finally{for(const [k,v] of Object.entries(prior)){if(v===undefined)delete process.env[k];else process.env[k]=v}}
});

