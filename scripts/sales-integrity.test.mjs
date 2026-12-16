import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { orderTransitionSql, paymentReferenceLockSql } from '../src/lib/sales-statements.ts';

test('payment references cannot be reused and orders retain valid transitions', async ()=>{
 const pg=await PGlite.create();
 try {
  for(const file of ['001_initial.sql','002_operations.sql','003_consent.sql','004_interior_categories.sql']){
   await pg.exec(await readFile(new URL('../database/'+file,import.meta.url),'utf8'));
  }
  await pg.exec(`
   INSERT INTO customers(name,phone) VALUES('Fixture','fixture');
   INSERT INTO enquiries(customer_id,message) SELECT id,'Fixture' FROM customers;
   INSERT INTO quotations(enquiry_id,description,amount_kobo)
     SELECT e.id,'Fixture quote '||n,1000 FROM enquiries e CROSS JOIN generate_series(1,4)n;
   INSERT INTO orders(quotation_id) SELECT id FROM quotations;
  `);
  const orders=(await pg.query('SELECT id FROM orders ORDER BY id')).rows;
  const transition=(i,status,reference='')=>pg.transaction(async tx=>{
   if(status==='paid')await tx.query(paymentReferenceLockSql,[reference]);
   return (await tx.query(orderTransitionSql,[orders[i].id,status,reference])).rows.length;
  });
  assert.equal(await transition(0,'fulfilled'),0);
  assert.equal(await transition(0,'paid',''),0);
  assert.equal(await transition(0,'paid',' Transfer-123 '),1);
  assert.equal(await transition(1,'paid','transfer-123'),0);
  assert.equal(await transition(0,'paid','other'),0);
  assert.equal(await transition(0,'fulfilled'),1);
  assert.equal(await transition(1,'paid','TRANSFER-123'),0);
  assert.equal(await transition(2,'cancelled'),1);
  assert.equal(await transition(2,'paid','transfer-999'),0);
  assert.equal(await transition(1,'paid','transfer-456'),1);
  const records=(await pg.query('SELECT status,payment_reference,paid_at,fulfilled_at FROM orders WHERE id=$1',[orders[0].id])).rows;
  assert.equal(records[0].status,'fulfilled');
  assert.equal(records[0].payment_reference,'Transfer-123');
  assert.ok(records[0].paid_at&&records[0].fulfilled_at);
  assert.equal((await pg.query("SELECT status FROM enquiries")).rows[0].status,'won');
  assert.equal(Number((await pg.query("SELECT count(*) AS n FROM audit_log")).rows[0].n),4);
  // Test the extra database-level safeguards independently of server actions.
  await pg.exec(await readFile(new URL('../database/005_sales_integrity.sql',import.meta.url),'utf8'));
  await assert.rejects(pg.query("UPDATE orders SET status='paid',payment_reference=' transfer-123 ',paid_at=now() WHERE id=$1",[orders[3].id]), e=>e.code==='23505');
  await assert.rejects(pg.query("UPDATE orders SET status='paid',payment_reference='',paid_at=now() WHERE id=$1",[orders[3].id]), e=>e.code==='23514');
  await assert.rejects(pg.query("UPDATE orders SET status='fulfilled',payment_reference='valid-new',paid_at=now() WHERE id=$1",[orders[3].id]), e=>e.code==='23514');
 } finally {await pg.close();}
});
