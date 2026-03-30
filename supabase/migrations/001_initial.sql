-- ============================================================
-- QUẦY BÁN HÀNG — Initial Migration
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── TABLE: products ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  unit       TEXT NOT NULL,
  price      BIGINT NOT NULL CHECK (price >= 0),
  stock      INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── TABLE: orders ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  total      BIGINT NOT NULL CHECK (total >= 0),
  items      JSONB NOT NULL,
  status     TEXT DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TRIGGER: decrement stock on new order ────────────────
CREATE OR REPLACE FUNCTION decrement_stock_on_order()
RETURNS TRIGGER AS $$
DECLARE
  item JSONB;
BEGIN
  FOR item IN SELECT * FROM jsonb_array_elements(NEW.items)
  LOOP
    UPDATE products
    SET stock = GREATEST(stock - (item->>'qty')::int, 0)
    WHERE id = (item->>'id')::UUID;
  END LOOP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS orders_decrement_stock ON orders;
CREATE TRIGGER orders_decrement_stock
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION decrement_stock_on_order();

-- ── SEED DATA ─────────────────────────────────────────────
INSERT INTO products (name, unit, price, stock) VALUES
  ('Cà phê sữa đá', 'ly',   35000, 100),
  ('Trà đào cam sả', 'ly',  45000, 80),
  ('Bánh mì thịt',   'cái', 25000, 50),
  ('Nước suối',      'chai', 10000, 200),
  ('Bánh flan',      'cái', 15000, 60)
ON CONFLICT DO NOTHING;

-- ── ROW LEVEL SECURITY ───────────────────────────────────
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders  ENABLE ROW LEVEL SECURITY;

-- products: anyone can SELECT; authenticated users can INSERT/UPDATE/DELETE
CREATE POLICY "products_select" ON products
  FOR SELECT USING (true);

CREATE POLICY "products_insert" ON products
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "products_update" ON products
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "products_delete" ON products
  FOR DELETE USING (auth.role() = 'authenticated');

-- orders: authenticated users can SELECT and INSERT
CREATE POLICY "orders_select" ON orders
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "orders_insert" ON orders
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- ── ENABLE REALTIME ──────────────────────────────────────
-- In Supabase Dashboard: Database > Replication > enable replication
-- Or run this:
ALTER PUBLICATION supabase_realtime ADD TABLE products;
ALTER PUBLICATION supabase_realtime ADD TABLE orders;