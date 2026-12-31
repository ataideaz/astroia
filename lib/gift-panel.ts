// Números do presente de casal no painel. Compras saem dos pedidos reais (sem os marcados como teste);
// os passos antes da compra saem da contagem anônima. Nada do que foi escrito no presente aparece aqui.
import { env } from "cloudflare:workers";
import { cleanAttribution, dayInBrazil, normalizeName, sourceOf, type Attribution } from "./attribution";
import { giftOpen } from "./gift-orders";
import { payStep } from "./pay-step";
import { productPrice } from "./products";

export async function giftPanel(days: number) {
  const fromDay = dayInBrazil(Date.now() - (days - 1) * 86400000), from = Date.parse(`${fromDay}T03:00:00Z`);
  const [events, orders] = await Promise.all([
    env.DB.prepare(`SELECT type, source, campaign, ad, COUNT(*) AS total FROM site_events WHERE day >= ? AND type LIKE 'gift!_%' ESCAPE '!' GROUP BY type, source, campaign, ad`)
      .bind(fromDay).all<{ type: string; source: string; campaign: string | null; ad: string | null; total: number }>(),
    env.DB.prepare(`SELECT po.id, po.customer_email AS email, po.person_name AS name, po.amount_cents AS cents, po.status, po.provider_status AS provider, po.provider_payment_id IS NOT NULL AS paid_id,
        po.updated_at, po.created_at, po.approved_at, ro.token_hash AS gift, ro.attribution_json AS attr
      FROM payment_orders po LEFT JOIN report_orders ro ON ro.order_id = po.id
      WHERE po.offer_mode = 'gift' AND po.excluded_at IS NULL AND COALESCE(po.approved_at, po.created_at) >= ? ORDER BY COALESCE(po.approved_at, po.created_at) DESC LIMIT 2000`)
      .bind(from).all<{ id: string; email: string | null; name: string | null; cents: number; status: string; provider: string | null; paid_id: number; updated_at: number; created_at: number; approved_at: number | null; gift: string | null; attr: string | null }>(),
  ]);
  const steps = [0, 0, 0, 0, 0], ads = new Map<string, { label: string; hint: string; visits: number; checkouts: number; sales: number; revenue: number }>();
  const ad = (source: string, campaign?: string | null, name?: string | null) => {
    const label = normalizeName(name ?? undefined) ?? source, hint = [source, normalizeName(campaign ?? undefined)].filter(Boolean).join(" · "), key = `${label}|${hint}`;
    return ads.get(key) ?? ads.set(key, { label, hint, visits: 0, checkouts: 0, sales: 0, revenue: 0 }).get(key)!;
  };
  for (const row of events.results) {
    const step = Number(row.type.slice(5));
    if (steps[step] !== undefined) steps[step] += row.total;
    if (step === 0) ad(row.source, row.campaign, row.ad).visits += row.total;
  }
  // Quem trocou o Pix pelo cartão tem dois pedidos: conta como um presente só.
  const gifts = new Set<string>();
  let sales = 0, revenue = 0, refunds = 0, checkouts = 0;
  for (const o of orders.results) {
    let from: Attribution | null = null;
    try { const raw = o.attr ? JSON.parse(o.attr)?.attribution : null; from = raw ? cleanAttribution(raw) : null; } catch { from = null; }
    const row = ad(sourceOf(from), from?.campaign, from?.content);
    if (!gifts.has(o.gift ?? o.id)) { gifts.add(o.gift ?? o.id); checkouts += 1; row.checkouts += 1; }
    if (o.status === "approved") { sales += 1; revenue += o.cents; row.sales += 1; row.revenue += o.cents / 100; }
    if (o.status === "refunded" || o.status === "charged_back") refunds += 1;
  }
  return {
    open: giftOpen(), price: productPrice("gift") / 100, sales, revenue: revenue / 100, refunds,
    funnel: [["Abriram a página", steps[0]], ["Começaram um presente", steps[1]], ["Chegaram ao fim", steps[2]], ["Viram o preço", steps[3]], ["Clicaram em pagar", checkouts], ["Pagaram", sales]] as Array<[string, number]>,
    ads: [...ads.values()].sort((a, b) => b.revenue - a.revenue || b.visits - a.visits).slice(0, 40),
    orders: orders.results.slice(0, 500).map((o) => ({ order: o.id, at: o.approved_at ?? o.created_at, email: o.email, name: o.name, value: o.cents / 100, step: o.status === "approved" ? "paid" : payStep(o.status, o.provider, Boolean(o.paid_id), o.updated_at) })),
  };
}
