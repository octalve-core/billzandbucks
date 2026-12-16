CREATE TABLE IF NOT EXISTS products (
 id text PRIMARY KEY CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), category text NOT NULL CHECK(category IN ('living-room','bedroom','dining-room','sideboards')), name text NOT NULL, description text NOT NULL, image text NOT NULL, alt text NOT NULL, gallery jsonb NOT NULL DEFAULT '[]', specifications jsonb NOT NULL DEFAULT '{}', price_kobo bigint CHECK(price_kobo >= 0 AND price_kobo <= 100000000000), published boolean NOT NULL DEFAULT false, featured boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE IF NOT EXISTS customers (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, phone text NOT NULL UNIQUE, marketing_consent boolean NOT NULL DEFAULT false, consent_updated_at timestamptz, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE IF NOT EXISTS enquiries (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid NOT NULL REFERENCES customers(id), product_id text REFERENCES products(id), message text NOT NULL, source text NOT NULL DEFAULT 'direct', campaign text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'new' CHECK(status IN ('new','qualified','quoted','won','lost')), next_followup date, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE IF NOT EXISTS quotations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), enquiry_id uuid NOT NULL REFERENCES enquiries(id), description text NOT NULL, amount_kobo bigint NOT NULL CHECK(amount_kobo > 0 AND amount_kobo <= 100000000000), created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE IF NOT EXISTS orders (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), quotation_id uuid NOT NULL UNIQUE REFERENCES quotations(id), status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','paid','fulfilled','cancelled')), paid_at timestamptz, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE IF NOT EXISTS admin_sessions (token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL);

CREATE TABLE IF NOT EXISTS rate_limits (key text PRIMARY KEY, window_start timestamptz NOT NULL, count integer NOT NULL);

CREATE TABLE IF NOT EXISTS audit_log (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, action text NOT NULL, subject text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());

CREATE INDEX IF NOT EXISTS products_public_idx ON products (published,category,featured);

CREATE INDEX IF NOT EXISTS enquiries_followup_idx ON enquiries (status,next_followup);

CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status,created_at);

INSERT INTO products (id,category,name,description,image,alt,gallery,published,featured) VALUES
('living-01','living-room','Contemporary living room set','Soft neutral seating and sculptural modern details.','/images/living.webp','Cream sofas with warm timber accents in a contemporary living room','[]',true,true),
('bedroom-01','bedroom','Upholstered bedroom set','A coordinated bedroom look in warm, muted tones.','/images/bedroom.webp','Neutral upholstered bed with matching bedside furniture and dresser','[]',true,true),
('dining-01','dining-room','Modern dining set','A light dining table paired with upholstered seating.','/images/dining-light.webp','Light dining table, upholstered chairs and a matching sideboard','["/images/dining-detail.webp"]',true,true),
('storage-01','sideboards','Contemporary sideboard','A statement storage piece in rich brown tones.','/images/dining-dark.webp','Dark contemporary dining room with a brown sideboard and pendant lighting','[]',true,true) ON CONFLICT(id) DO NOTHING;
