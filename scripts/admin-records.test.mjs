import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { parseEmail } from '../src/lib/email-address.ts';
import { PGlite } from '@electric-sql/pglite';
import { adminPageSize, parseRecordOptions, readAdminRecords } from '../src/lib/admin-records.ts';

test('admin record queries cover the entire catalogue and sales history with safe filters', async ()=>{
 const pg=await PGlite.create();
 try {
  for(const file of ['001_initial.sql','002_operations.sql','003_consent.sql','004_interior_categories.sql','006_enquiry_email.sql']){
   await pg.exec(await readFile(new URL('../database/'+file,import.meta.url),'utf8'));
  }
  // These records exist only in a disposable in-memory Postgres instance.
  await pg.exec(`
   INSERT INTO products(id,category,name,description,image,alt,published,created_at)
    SELECT 'fixture-product-'||n,'lighting','Fixture product '||n,'Synthetic','/images/living.webp','Fixture',n%2=0,'2020-01-01'::timestamptz FROM generate_series(1,235)n;
   INSERT INTO products(id,category,name,description,image,alt,published)
    VALUES('fixture-literal','lighting','Literal 100%_offer','Synthetic','/images/living.webp','Fixture',false);
   INSERT INTO customers(name,phone,created_at)
    SELECT 'Fixture customer '||n,'fixture-'||n,'2020-01-01'::timestamptz FROM generate_series(1,235)n;
   INSERT INTO enquiries(customer_id,message,status,source,campaign,created_at)
    SELECT id,'Fixture lead',CASE WHEN phone='fixture-1' THEN 'lost' ELSE 'new' END,'fixture','fixture-campaign','2020-01-01'::timestamptz FROM customers;
   INSERT INTO quotations(enquiry_id,description,amount_kobo,created_at)
    SELECT id,'Fixture quote',10000,'2020-01-01'::timestamptz FROM enquiries;
   INSERT INTO orders(quotation_id,status,paid_at,payment_reference,created_at)
    SELECT q.id,CASE WHEN c.phone='fixture-1' THEN 'paid' ELSE 'pending' END,
      CASE WHEN c.phone='fixture-1' THEN now() ELSE NULL END,
      CASE WHEN c.phone='fixture-1' THEN 'fixture-payment' ELSE NULL END,'2020-01-01'::timestamptz
    FROM quotations q JOIN enquiries e ON e.id=q.enquiry_id JOIN customers c ON c.id=e.customer_id WHERE c.phone<>'fixture-235';
  `);
  await pg.exec("UPDATE enquiries SET contact_email='fixture@example.com',receipt_email_status='pending' WHERE customer_id=(SELECT id FROM customers WHERE phone='fixture-234')");
  const run=async(query,params)=>(await pg.query(query,params)).rows;
  for(const [section,total] of [['products',240],['enquiries',235],['quotes',235],['orders',234],['customers',235]]){
   const first=await readAdminRecords(run,parseRecordOptions(section));
   assert.equal(first.navigation.total,total,section+' record count');
   assert.equal(first.rows.length,adminPageSize);
   const second=await readAdminRecords(run,parseRecordOptions(section,{page:'2'}));
   assert.equal(second.rows.length,adminPageSize);
   assert.ok(first.rows.every(r=>!second.rows.some(s=>s.id===r.id)),section+' stable unique order');
   const older=await readAdminRecords(run,parseRecordOptions(section,{page:'21'}));
   assert.equal(older.rows.length,adminPageSize,section+' older than first 200 records');
   const matches=await readAdminRecords(run,parseRecordOptions(section,{q:section==='products'?'Fixture product 235':'Fixture customer 234'}));
   assert.equal(matches.navigation.total,1,section+' global search');
  }
  const byEmail=await readAdminRecords(run,parseRecordOptions('enquiries',{q:'fixture@example.com'}));
  assert.equal(byEmail.rows.length,1);
  assert.equal(byEmail.rows[0].receipt_email_status,'pending');
  const byCustomerEmail=await readAdminRecords(run,parseRecordOptions('customers',{q:'fixture@example.com'}));
  assert.equal(byCustomerEmail.rows.length,1);
  assert.equal(byCustomerEmail.rows[0].contact_email,'fixture@example.com');
  assert.equal((await pg.query("SELECT count(*)::int AS count FROM enquiries WHERE receipt_email_status='not_requested'")).rows[0].count,234);
  const literal=await readAdminRecords(run,parseRecordOptions('products',{q:'%_'}));
  assert.equal(literal.rows.length,1);
  assert.equal(literal.rows[0].id,'fixture-literal');
  assert.equal((await readAdminRecords(run,parseRecordOptions('products',{q:"' OR 1=1 --"}))).navigation.total,0);
  const lost=await readAdminRecords(run,parseRecordOptions('enquiries',{status:'lost'}));
  assert.equal(lost.navigation.total,1);
  assert.equal(lost.rows[0].status,'lost');
  const paid=await readAdminRecords(run,parseRecordOptions('orders',{status:'paid'}));
  assert.equal(paid.navigation.total,1);
  assert.equal(paid.rows[0].payment_reference,'fixture-payment');
  const customer=await readAdminRecords(run,parseRecordOptions('customers',{status:'customer'}));
  assert.equal(customer.navigation.total,1);
  assert.equal(Number(customer.rows[0].purchases),1);
  assert.equal(Number(customer.rows[0].spend),10000);
  const missing=await readAdminRecords(run,parseRecordOptions('orders',{page:'9999'}));
  assert.equal(missing.navigation.page,1);
  assert.equal(missing.navigation.total,234);
  assert.equal(parseRecordOptions('orders',{page:'-5',status:'invalid'}).page,1);
  assert.equal(parseRecordOptions('orders',{status:'invalid'}).status,'');
 } finally {await pg.close();}
});

test('optional email validation rejects header injection, invalid domains and excessive length',()=>{
 assert.equal(parseEmail(''),undefined);assert.equal(parseEmail(null),undefined);
 assert.equal(parseEmail('  Buyer+offer@EXAMPLE.COM  '),'Buyer+offer@example.com');
 for(const input of ['a@b','a..b@example.com','x@example.com\r\nBcc: a@example.com','not an email','x@-example.com','a'.repeat(65)+'@example.com'])assert.equal(parseEmail(input),null,input);
});
