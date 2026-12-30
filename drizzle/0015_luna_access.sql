-- Quem já fez a Luna e volta por outro navegador ganha uma nova chave para o MESMO 2027.
CREATE TABLE IF NOT EXISTS luna_access (
  alias_hash TEXT PRIMARY KEY NOT NULL,
  token_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
