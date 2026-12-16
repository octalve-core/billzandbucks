-- Run as one transaction after checking existing payment records.
-- A transfer reference must identify one paid/fulfilled order, irrespective of case.
CREATE UNIQUE INDEX IF NOT EXISTS orders_unique_payment_reference_idx
 ON orders (lower(btrim(payment_reference)))
 WHERE status IN ('paid','fulfilled') AND payment_reference IS NOT NULL AND btrim(payment_reference)<>'';

ALTER TABLE orders ADD CONSTRAINT orders_payment_evidence_check CHECK (
 status NOT IN ('paid','fulfilled') OR
 (payment_reference IS NOT NULL AND btrim(payment_reference)<>'' AND paid_at IS NOT NULL)
);
ALTER TABLE orders ADD CONSTRAINT orders_fulfilment_evidence_check CHECK (
 status<>'fulfilled' OR fulfilled_at IS NOT NULL
);
