import { database, digest } from "./guest-reports";

// Passe de teste do dono: um código aleatório que só nasce no painel (ADMIN_KEY).
// No banco fica só o hash, com validade. count = -1 separa o passe dos limites de uso.
const DAYS = 90;
const idOf = (pass: string) => digest(`luna-test-pass:${pass}`);

export async function createTestPass() {
  const pass = Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
  await (await database()).prepare("INSERT INTO guest_limits (id, count, expires_at) VALUES (?, -1, ?)").bind(await idOf(pass), Date.now() + DAYS * 86400000).run();
  return { pass, days: DAYS };
}
export async function cancelTestPasses() {
  await (await database()).prepare("DELETE FROM guest_limits WHERE count = -1").run();
}
export async function validTestPass(pass: unknown) {
  if (typeof pass !== "string" || !/^[a-f0-9]{64}$/.test(pass)) return false;
  return Boolean(await (await database()).prepare("SELECT 1 FROM guest_limits WHERE id = ? AND count = -1 AND expires_at > ?").bind(await idOf(pass), Date.now()).first());
}
