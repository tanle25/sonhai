-- ============================================================
-- Migration 003: Store settings + invoice template
-- ============================================================

ALTER TABLE store_info
  ADD COLUMN IF NOT EXISTS bank_name TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS bank_account_name TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS bank_account_number TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS invoice_template TEXT DEFAULT 'modern';

UPDATE store_info
SET
  bank_name = COALESCE(bank_name, ''),
  bank_account_name = COALESCE(bank_account_name, ''),
  bank_account_number = COALESCE(bank_account_number, ''),
  invoice_template = COALESCE(invoice_template, 'modern')
WHERE id = 'config';
