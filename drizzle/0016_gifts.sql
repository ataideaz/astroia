-- Piloto do presente de casal: guardado por 30 dias; a chave fica só como hash.
CREATE TABLE IF NOT EXISTS gifts (
  token_hash TEXT PRIMARY KEY NOT NULL,
  key_hash TEXT NOT NULL,
  gift_json TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
