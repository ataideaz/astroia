// Venda do presente de casal. O que libera o link é sempre um pedido aprovado no banco, nunca um clique.
// "own" é a chave de quem criou (fica no aparelho dela). O link de quem recebe sai dessa chave,
// e só é entregue depois do pagamento.
import type { GiftInput } from "../app/presente/gift-data";
import { GIFT_DAYS, giftView } from "./gift";
import { database, digest, isOpenStatus } from "./guest-reports";
import { readEnv } from "./runtime-env";

const DAY = 86400000;
/** Rascunho sem pagamento: apagado depois deste prazo (o Pix vale 24 horas). */
const DRAFT_DAYS = 7;
const good = (value: unknown, size: number): value is string => typeof value === "string" && new RegExp(`^[a-f0-9]{${size}}$`).test(value);
const linkId = async (own: string) => (await digest(`gift-id:${own}`)).slice(0, 32);

/** GIFT_OPEN=1 abre a criação para qualquer pessoa. Desligado, só com o link de teste do painel. */
export const giftOpen = () => readEnv("GIFT_OPEN") === "1";

export type GiftOrder = { order_id: string; checkout_url: string | null; status: string | null; amount_cents: number | null; approved_at: number | null; provider_payment_id: string | null; updated_at: number };
export async function giftOrders(own: string) {
  const { results } = await (await database()).prepare(`SELECT ro.order_id, ro.checkout_url, po.status, po.amount_cents, po.approved_at, po.provider_payment_id, po.updated_at
    FROM report_orders ro JOIN payment_orders po ON po.id = ro.order_id
    WHERE ro.token_hash = ? AND po.offer_mode = 'gift' ORDER BY ro.created_at DESC LIMIT 20`).bind(await digest(own)).all<GiftOrder>();
  return results;
}

const APPROVED = "(SELECT MIN(po.approved_at) FROM report_orders ro JOIN payment_orders po ON po.id = ro.order_id WHERE ro.token_hash = gifts.report_hash AND po.status = 'approved' AND po.offer_mode = 'gift')";
async function clean() {
  await (await database()).prepare(`DELETE FROM gifts WHERE (report_hash IS NULL AND created_at < ?1)
    OR (report_hash IS NOT NULL AND created_at < ?2 AND COALESCE(${APPROVED}, 0) < ?1)`).bind(Date.now() - GIFT_DAYS * DAY, Date.now() - DRAFT_DAYS * DAY).run();
}

export function checkOwn(own: unknown): asserts own is string { if (!good(own, 64)) throw new Error("Não achei este presente. Comece de novo."); }

/** Guarda (ou corrige) o presente. free = modo teste do dono: libera sem pagar. */
export async function saveGift(own: string, gift: GiftInput, free = false) {
  await clean();
  const now = Date.now();
  await (await database()).prepare(`INSERT INTO gifts (token_hash, key_hash, gift_json, created_at, report_hash) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(token_hash) DO UPDATE SET gift_json = excluded.gift_json, created_at = CASE WHEN gifts.report_hash IS NULL THEN gifts.created_at ELSE excluded.created_at END,
      report_hash = CASE WHEN gifts.report_hash IS NULL THEN NULL ELSE excluded.report_hash END`)
    .bind(await digest(`gift:${await linkId(own)}`), await digest(`gift-key:${own}`), JSON.stringify(gift), now, free ? null : await digest(own)).run();
}

type Row = { gift_json: string; created_at: number; report_hash: string | null; approved_at: number | null };
const until = (row: Row) => (row.report_hash === null ? row.created_at : row.approved_at ?? 0) + GIFT_DAYS * DAY;
async function find(id: string) {
  return (await database()).prepare(`SELECT gift_json, created_at, report_hash, ${APPROVED} AS approved_at FROM gifts WHERE token_hash = ?`).bind(await digest(`gift:${id}`)).first<Row>();
}

/** Quem recebe: só abre pago e dentro do prazo. */
export async function openGift(id: unknown) {
  const row = good(id, 32) ? await find(id) : null;
  if (!row || until(row) < Date.now()) throw new Error("Este presente não está mais no ar. Fale com quem te mandou.");
  return { ...giftView(JSON.parse(row.gift_json) as GiftInput), until: until(row) };
}

/** O que quem criou pode saber. O link só vai junto quando o pedido está aprovado. */
export async function giftState(own: string, withGift = false) {
  const row = await find(await linkId(own));
  if (!row) return { found: false as const };
  const live = row.report_hash === null || row.approved_at !== null, end = until(row);
  if (live && end < Date.now()) return { found: false as const };
  const gift = JSON.parse(row.gift_json) as GiftInput;
  const pix = live ? undefined : (await giftOrders(own)).find((o) => isOpenStatus(o.status) && o.checkout_url === "direct" && o.provider_payment_id && o.updated_at > Date.now() - DAY);
  return { found: true as const, ...(live ? { id: await linkId(own), until: end } : {}), to: gift.to, ...(withGift ? { gift } : {}), waiting: Boolean(pix) };
}

/** Pergunta ao Mercado Pago pelos pedidos em aberto. */
export async function refreshGift(own: string) {
  const { refreshPaymentOrder } = await import("./mercado-pago");
  for (const order of (await giftOrders(own)).filter((o) => isOpenStatus(o.status)).slice(0, 3)) {
    try { await refreshPaymentOrder(order.order_id); } catch { /* um pedido com problema não impede os outros */ }
  }
}

export async function removeGift(own: string) {
  const result = await (await database()).prepare("DELETE FROM gifts WHERE key_hash = ?").bind(await digest(`gift-key:${own}`)).run();
  if (!result.meta?.changes) throw new Error("Este presente já tinha sido apagado.");
}
