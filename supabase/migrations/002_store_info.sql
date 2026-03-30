-- ============================================================
-- Migration 002: Store Info + Orders with order number
-- ============================================================

-- Table: store_info (single row)
CREATE TABLE IF NOT EXISTS store_info (
  id            TEXT PRIMARY KEY DEFAULT 'config',
  store_name    TEXT NOT NULL DEFAULT 'Quay Ban Hang',
  subtext       TEXT DEFAULT 'Ca phe & Do uong',
  phone         TEXT DEFAULT '',
  address       TEXT DEFAULT '',
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default
INSERT INTO store_info (id, store_name, subtext, phone, address)
VALUES ('config', 'Quay Ban Hang', 'Ca phe & Do uong', '0909 123 456', '123 Duong ABC, Quan 1, TP.HCM')
ON CONFLICT (id) DO NOTHING;

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_store_info_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS store_info_updated_at ON store_info;
CREATE TRIGGER store_info_updated_at
  BEFORE UPDATE ON store_info
  FOR EACH ROW EXECUTE FUNCTION update_store_info_updated_at();

-- Add order_number to orders (human-readable, sequential)
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
DECLARE
  next_num BIGINT;
BEGIN
  SELECT COALESCE(MAX(order_num), 0) + 1 INTO next_num
  FROM orders WHERE DATE(created_at) = CURRENT_DATE;
  NEW.order_num := next_num;
  NEW.order_number := TO_CHAR(CURRENT_DATE, 'DDMMYY') || '-' || LPAD(next_num::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add columns if not exist
ALTER TABLE orders ADD COLUMN IF NOT EXISTS order_num BIGINT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS order_number TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_name TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_phone TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_address TEXT;

DROP TRIGGER IF EXISTS orders_order_number ON orders;
CREATE TRIGGER orders_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION generate_order_number();

-- RLS for store_info (authenticated can read/update)
ALTER TABLE store_info ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "store_info_select" ON store_info;
CREATE POLICY "store_info_select" ON store_info
  FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "store_info_update" ON store_info;
CREATE POLICY "store_info_update" ON store_info
  FOR UPDATE USING (auth.role() = 'authenticated');
