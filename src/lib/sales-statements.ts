// The lock and order transition must run as separate statements in one
// READ COMMITTED transaction, so the second statement sees committed payments.
export const paymentReferenceLockSql = "SELECT pg_advisory_xact_lock(hashtextextended(lower(btrim($1::text)), 4187))";
export const orderTransitionSql = `
WITH changed AS (
 UPDATE orders o SET status=$2::text,
 payment_reference=CASE WHEN $2::text='paid' THEN btrim($3::text) ELSE o.payment_reference END,
 paid_at=CASE WHEN $2::text='paid' THEN now() ELSE o.paid_at END,
 fulfilled_at=CASE WHEN $2::text='fulfilled' THEN now() ELSE o.fulfilled_at END
 WHERE o.id=$1::uuid
 AND ((o.status='pending' AND $2::text IN ('paid','cancelled')) OR (o.status='paid' AND $2::text='fulfilled'))
 AND ($2::text<>'paid' OR (btrim($3::text)<>'' AND NOT EXISTS (
   SELECT 1 FROM orders existing WHERE existing.id<>o.id
   AND existing.status IN ('paid','fulfilled')
   AND lower(btrim(existing.payment_reference))=lower(btrim($3::text))
 )))
 RETURNING o.quotation_id
), lead_update AS (
 UPDATE enquiries SET status='won',updated_at=now()
 WHERE $2::text='paid' AND id IN (SELECT enquiry_id FROM quotations WHERE id IN (SELECT quotation_id FROM changed))
), audit AS (
 INSERT INTO audit_log(action,subject)
 SELECT 'order_'||$2::text,($1::uuid)::text FROM changed
)
SELECT * FROM changed`;
