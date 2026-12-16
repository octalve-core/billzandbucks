ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS marketing_requested boolean NOT NULL DEFAULT false;
