-- Expand allowed product categories without modifying existing rows.
BEGIN;
ALTER TABLE public.products DROP CONSTRAINT products_category_check;
ALTER TABLE public.products ADD CONSTRAINT products_category_check CHECK (category IN ('living-room', 'bedroom', 'dining-room', 'sideboards', 'tv-consoles', 'lighting', 'mirrors', 'wall-art', 'decor-accessories', 'interior-finishes'));
COMMIT;
