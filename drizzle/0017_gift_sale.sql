-- Venda do presente de casal. report_hash liga o presente aos pedidos (report_orders.token_hash).
-- Vazio = presente de teste, liberado sem pagamento e contado a partir da criação.
ALTER TABLE gifts ADD COLUMN report_hash TEXT;
CREATE INDEX IF NOT EXISTS gifts_report_hash ON gifts (report_hash);
