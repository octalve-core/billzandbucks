-- Additive: existing enquiries are preserved and never queued for email.
ALTER TABLE enquiries
 ADD COLUMN IF NOT EXISTS contact_email text CHECK (contact_email IS NULL OR char_length(contact_email) BETWEEN 3 AND 254),
 ADD COLUMN IF NOT EXISTS receipt_email_status text NOT NULL DEFAULT 'not_requested' CHECK (receipt_email_status IN ('not_requested','pending','sending','accepted','failed')),
 ADD COLUMN IF NOT EXISTS receipt_email_attempts integer NOT NULL DEFAULT 0 CHECK (receipt_email_attempts BETWEEN 0 AND 3),
 ADD COLUMN IF NOT EXISTS receipt_email_first_attempt_at timestamptz,
 ADD COLUMN IF NOT EXISTS receipt_email_attempted_at timestamptz,
 ADD COLUMN IF NOT EXISTS receipt_email_id text;
CREATE INDEX IF NOT EXISTS enquiries_contact_email_idx ON enquiries(customer_id,created_at DESC) WHERE contact_email IS NOT NULL;
