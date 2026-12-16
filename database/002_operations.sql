CREATE TABLE IF NOT EXISTS marketing_events (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, event text NOT NULL CHECK(event IN ('page_view','product_view','enquiry_click','call_click')), path text NOT NULL, source text NOT NULL DEFAULT 'direct', campaign text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());

CREATE INDEX IF NOT EXISTS marketing_events_report_idx ON marketing_events(created_at,event,source,campaign);

ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_reference text;

ALTER TABLE orders ADD COLUMN IF NOT EXISTS fulfilled_at timestamptz;

ALTER TABLE customers ADD COLUMN IF NOT EXISTS loyalty_note text NOT NULL DEFAULT '';
