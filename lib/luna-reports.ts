// Luna: cria, lê e atualiza o "Seu 2027" (mesma tabela dos mapas, com kind = "luna").
import { WORDS } from "./luna-data";
import { BOX_COUNT, adultBirthDate, lunaDuo, lunaFree, lunaFull, signOf, type LunaRecord } from "./luna";
import { database, digest, isOpenStatus, reportRow } from "./guest-reports";
import { parseItems, productPrice, type ProductId } from "./products";
import type { Attribution } from "./attribution";

/** Trocas da pessoa em "Nós dois" depois da primeira leitura. */
const DUO_SAVES = 3;
const cleanName = (value: unknown) => (typeof value === "string" ? value.replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 18) : "");

export async function createLuna(input: { name?: unknown; email: string; marketingConsent?: unknown; birthDate?: unknown; picks?: unknown; card?: unknown }, attribution: Attribution | null, geo: string | null) {
  const name = cleanName(input.name);
  if (!name) throw new Error("Me conta o seu nome.");
  const birthDate = adultBirthDate(input.birthDate);
  const picks = Array.isArray(input.picks) ? [...new Set(input.picks.map(Number))] : [];
  if (picks.length !== 3 || picks.some((i) => !Number.isInteger(i) || i < 0 || i >= WORDS.length)) throw new Error("Escolha 3 planetas antes.");
  const card = Number(input.card);
  if (!Number.isInteger(card) || card < 0 || card > 6) throw new Error("Escolha uma carta antes.");
  const record: LunaRecord = { kind: "luna", name, birthDate, picks, card, box: null, duo: null };
  // Mesmos nomes de campo do mapa: o painel lê nome, e-mail, aceite e idade daqui.
  const request = { kind: "luna", name, email: input.email, marketingConsent: input.marketingConsent === true, recipientType: "self", birthDate, reportTier: "free" };
  const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
  await (await database()).prepare("INSERT INTO guest_reports (token_hash, request_json, analysis_json, attribution_json, geo, created_at) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(await digest(token), JSON.stringify(request), JSON.stringify(record), Object.values(attribution ?? {}).some((v) => v !== undefined) ? JSON.stringify(attribution) : null, geo, Date.now()).run();
  return token;
}

export async function getLuna(token: unknown) {
  const { row, orders, tokenHash } = await reportRow(token);
  const record = JSON.parse(row.analysis_json) as LunaRecord;
  if (record.kind !== "luna") throw new Error("Este link é de um mapa. Abra em meuastroia.com.br/mapa.");
  const owned = new Set<ProductId>();
  for (const order of orders) if (order.status === "approved") parseItems(order.items).forEach((item) => owned.add(item));
  const luna = owned.has("luna"), duo = luna && owned.has("duo");
  return { record, tokenHash, email: String(JSON.parse(row.request_json).email ?? ""), owned: { luna, duo }, pendingOrderIds: orders.filter((o) => isOpenStatus(o.status)).map((o) => o.order_id).slice(0, 3) };
}

/** O que o navegador recebe: textos pagos só entram aqui com o pagamento aprovado. */
export function publicLuna({ record, owned, email }: Awaited<ReturnType<typeof getLuna>>) {
  return {
    ...lunaFree(record), owned, email,
    prices: { luna: productPrice("luna"), duo: productPrice("duo") },
    full: owned.luna ? lunaFull(record) : null,
    duo: owned.duo && record.duo ? { name: record.duo.name, mate: record.duo.mate, sign: signOf(record.duo.birthDate), html: lunaDuo(record, record.duo), left: Math.max(0, DUO_SAVES - record.duo.saves) } : null,
  };
}

async function store(tokenHash: string, before: LunaRecord, after: LunaRecord) {
  // Só grava se nada mudou no meio do caminho (dois toques ao mesmo tempo).
  const result = await (await database()).prepare("UPDATE guest_reports SET analysis_json = ? WHERE token_hash = ? AND analysis_json = ?")
    .bind(JSON.stringify(after), tokenHash, JSON.stringify(before)).run();
  return (result.meta?.changes ?? 0) > 0;
}

/** Escolhe a caixa grátis. Vale a primeira: as outras são do completo. */
export async function chooseBox(token: unknown, value: unknown) {
  const { record, tokenHash } = await getLuna(token);
  const box = Number(value);
  if (!Number.isInteger(box) || box < 0 || box >= BOX_COUNT) throw new Error("Escolha uma das caixas.");
  if (record.box === null) await store(tokenHash, record, { ...record, box });
}

export async function saveDuo(token: unknown, name: unknown, birthDate: unknown, owl: unknown) {
  const { record, tokenHash, owned } = await getLuna(token);
  if (!owned.duo) throw new Error("Nós dois ainda não está liberado.");
  const next = { name: cleanName(name), birthDate: adultBirthDate(birthDate), mate: owl === "o" ? "o" as const : "a" as const };
  const same = record.duo?.name === next.name && record.duo?.birthDate === next.birthDate;
  // Trocar só o desenho (corujo ou coruja) não gasta uma troca.
  if (!same && record.duo && record.duo.saves >= DUO_SAVES) throw new Error("Você já usou as trocas deste Nós dois.");
  const duo = { ...next, saves: record.duo ? record.duo.saves + (same ? 0 : 1) : 0 };
  if (!(await store(tokenHash, record, { ...record, duo }))) throw new Error("Não consegui salvar. Tente de novo.");
}
