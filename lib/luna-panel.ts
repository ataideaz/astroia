// Números do painel na fase da Luna. Mapas, cliques em pagar e vendas saem dos registros reais
// (sem os marcados como teste); visitas e telas saem da contagem anônima.
import { env } from "cloudflare:workers";
import { cleanAttribution, dayInBrazil, normalizeName, sourceOf, type Attribution } from "./attribution";
import { LUNA_SCREENS, LUNA_SINCE } from "./site-events";
import { BOX_NAMES } from "./luna";
import { WORDS } from "./luna-data";
import { SEX_LABELS, sexFromName } from "./name-sex";
import { readEnv } from "./runtime-env";

export type LunaBucket = { visits: number; made: number; read: number; opened: number; checkouts: number; sales: number; revenue: number };
type Group = { label: string; made: number; checkouts: number; sales: number };
const AGES: Array<[number, string]> = [[25, "18 a 24"], [35, "25 a 34"], [45, "35 a 44"], [55, "45 a 54"], [65, "55 a 64"], [999, "65 ou mais"]];

function parse(json: string | null, nested = false): Attribution | null {
  try { const raw = json ? JSON.parse(json) : null; const value = nested ? raw?.attribution : raw; return value ? cleanAttribution(value) : null; } catch { return null; }
}
function ageAt(birthDate: string, at: number) {
  const [y, m, d] = birthDate.split("-").map(Number), [ny, nm, nd] = dayInBrazil(at).split("-").map(Number);
  return ny - y - (nm < m || (nm === m && nd < d) ? 1 : 0);
}

export async function lunaPanel(days: number) {
  const fromDay = dayInBrazil(Date.now() - (days - 1) * 86400000);
  const from = Math.max(LUNA_SINCE, Date.parse(`${fromDay}T03:00:00Z`));
  const [events, maps, sales, refunds, waiting] = await Promise.all([
    env.DB.prepare(`SELECT day, type, source, campaign, ad, COUNT(*) AS total FROM site_events
      WHERE day >= ? AND created_at >= ? AND (type = 'visit' OR type LIKE 'luna!_%' ESCAPE '!' OR type LIKE 'of10!_%' ESCAPE '!') GROUP BY day, type, source, campaign, ad`)
      .bind(dayInBrazil(from), from).all<{ day: string; type: string; source: string; campaign: string | null; ad: string | null; total: number }>(),
    env.DB.prepare(`SELECT gr.analysis_json AS record, gr.created_at AS at, gr.geo, gr.attribution_json AS attr, gr.offer_viewed_at AS viewed, gr.offer_opened_at AS opened,
        (SELECT COUNT(*) FROM report_orders ro WHERE ro.token_hash = gr.token_hash) AS orders,
        (SELECT COUNT(*) FROM report_orders ro JOIN payment_orders po ON po.id = ro.order_id WHERE ro.token_hash = gr.token_hash AND po.status = 'approved' AND po.excluded_at IS NULL) AS paid,
        lower(json_extract(gr.request_json, '$.email')) IN (SELECT lower(json_extract(g.request_json, '$.email')) FROM guest_reports g WHERE g.excluded_at IS NULL AND json_extract(g.request_json, '$.email') IS NOT NULL AND COALESCE(json_extract(g.analysis_json, '$.kind'), '') <> 'luna') AS old
      FROM guest_reports gr WHERE gr.created_at >= ? AND gr.excluded_at IS NULL AND json_extract(gr.analysis_json, '$.kind') = 'luna' LIMIT 20000`)
      .bind(from).all<{ record: string; at: number; geo: string | null; attr: string | null; viewed: number | null; opened: number | null; orders: number; paid: number; old: number }>(),
    env.DB.prepare(`SELECT po.offer_mode AS mode, po.amount_cents AS cents, po.approved_at AS at, ro.attribution_json AS ro_attr, gr.attribution_json AS gr_attr
      FROM payment_orders po LEFT JOIN report_orders ro ON ro.order_id = po.id LEFT JOIN guest_reports gr ON gr.token_hash = ro.token_hash
      WHERE po.status = 'approved' AND po.approved_at >= ? AND po.excluded_at IS NULL AND gr.excluded_at IS NULL AND (po.offer_mode LIKE '%luna%' OR po.offer_mode LIKE '%duo%')
      ORDER BY po.approved_at DESC LIMIT 5000`)
      .bind(from).all<{ mode: string; cents: number; at: number; ro_attr: string | null; gr_attr: string | null }>(),
    env.DB.prepare(`SELECT COUNT(*) AS total, COALESCE(SUM(amount_cents), 0) AS cents FROM payment_orders
      WHERE status IN ('refunded', 'charged_back') AND updated_at >= ? AND excluded_at IS NULL AND (offer_mode LIKE '%luna%' OR offer_mode LIKE '%duo%')`)
      .bind(from).first<{ total: number; cents: number }>(),
    // Quem fez o mapa antigo, aceitou e-mails e ainda não fez a Luna: dá para convidar.
    env.DB.prepare(`SELECT COUNT(*) AS total FROM marketing_leads ml WHERE ml.marketing_consent = 1 AND ml.revoked_at IS NULL AND ml.excluded_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM marketing_suppressions ms WHERE ms.email = ml.email)
      AND ml.email NOT IN (SELECT lower(json_extract(g.request_json, '$.email')) FROM guest_reports g WHERE g.excluded_at IS NULL AND json_extract(g.request_json, '$.email') IS NOT NULL AND json_extract(g.analysis_json, '$.kind') = 'luna')
      AND ml.email IN (SELECT lower(json_extract(g.request_json, '$.email')) FROM guest_reports g WHERE g.excluded_at IS NULL AND json_extract(g.request_json, '$.email') IS NOT NULL AND COALESCE(json_extract(g.analysis_json, '$.kind'), '') <> 'luna')`)
      .first<{ total: number }>(),
  ]);

  const empty = (): LunaBucket => ({ visits: 0, made: 0, read: 0, opened: 0, checkouts: 0, sales: 0, revenue: 0 });
  const totals = empty(), byDay = new Map<string, LunaBucket>(), bySource = new Map<string, LunaBucket>(), byAd = new Map<string, LunaBucket>();
  const pick = (map: Map<string, LunaBucket>, key: string) => map.get(key) ?? map.set(key, empty()).get(key)!;
  const buckets = (day: string, source: string, campaign?: string | null, ad?: string | null) => {
    const list = [totals, pick(byDay, day), pick(bySource, source)];
    const camp = normalizeName(campaign ?? undefined), name = normalizeName(ad ?? undefined);
    if (camp || name) list.push(pick(byAd, `${name ?? "(sem nome)"}|${[source, camp].filter(Boolean).join(" · ")}`));
    return list;
  };

  const screens = LUNA_SCREENS.map((label) => ({ label, total: 0 }));
  const origins = new Map<string, number>();
  for (const row of events.results) {
    if (row.type.startsWith("of10_")) {
      const at = row.type.slice(5), label = at[0] === "t" ? `Cadeado: ${BOX_NAMES[Number(at[1])]}` : at === "m" ? "Mês mais forte" : at === "d" ? "O que falta no tema grátis" : at === "duo" ? "Nós dois, depois de pagar" : "Botão Abrir tudo";
      origins.set(label, (origins.get(label) ?? 0) + row.total);
    }
    const screen = /^luna_(\d+)$/.exec(row.type);
    if (screen && screens[Number(screen[1])]) screens[Number(screen[1])].total += row.total;
    if (row.type === "visit") for (const b of buckets(row.day, row.source, row.campaign, row.ad)) b.visits += row.total;
  }

  const groups = { box: new Map<string, Group>(), word: new Map<string, Group>(), age: new Map<string, Group>(), sex: new Map<string, Group>(), state: new Map<string, Group>() };
  const returning = { made: 0, checkouts: 0, sales: 0 };
  for (const row of maps.results) {
    let record: { name?: string; box?: number | null; picks?: number[]; birthDate?: string };
    try { record = JSON.parse(row.record); } catch { continue; }
    const attribution = parse(row.attr), paid = row.paid > 0, order = row.orders > 0;
    const read = paid || order || Boolean(row.viewed || row.opened), opened = paid || order || Boolean(row.opened);
    for (const b of buckets(dayInBrazil(row.at), sourceOf(attribution), attribution?.campaign, attribution?.content)) {
      b.made += 1; if (read) b.read += 1; if (opened) b.opened += 1; if (order) b.checkouts += 1;
    }
    const add = (map: Map<string, Group>, label: string) => {
      const g = map.get(label) ?? map.set(label, { label, made: 0, checkouts: 0, sales: 0 }).get(label)!;
      g.made += 1; if (order) g.checkouts += 1; if (paid) g.sales += 1;
    };
    if (typeof record.box === "number" && BOX_NAMES[record.box]) add(groups.box, BOX_NAMES[record.box]);
    for (const i of record.picks ?? []) if (WORDS[i]) add(groups.word, WORDS[i][0]);
    if (record.birthDate) { const age = ageAt(record.birthDate, row.at); add(groups.age, AGES.find(([max]) => age < max)![1]); }
    add(groups.sex, sexFromName(record.name));
    if (row.geo) add(groups.state, row.geo === "EXT" ? "Fora do Brasil" : row.geo);
    if (row.old) { returning.made += 1; if (order) returning.checkouts += 1; if (paid) returning.sales += 1; }
  }

  const products = new Map<string, { items: string; orders: number; revenue: number }>();
  let withDuo = 0;
  for (const sale of sales.results) {
    const attribution = parse(sale.ro_attr, true) ?? parse(sale.gr_attr), value = sale.cents / 100;
    for (const b of buckets(dayInBrazil(sale.at), sourceOf(attribution), attribution?.campaign, attribution?.content)) { b.sales += 1; b.revenue += value; }
    if (sale.mode.includes("duo")) withDuo += 1;
    const p = products.get(sale.mode) ?? products.set(sale.mode, { items: sale.mode, orders: 0, revenue: 0 }).get(sale.mode)!;
    p.orders += 1; p.revenue += value;
  }

  const cents = (n: number) => Math.round(n * 100) / 100;
  const rows = (map: Map<string, LunaBucket>) => [...map].map(([key, b]) => { const [label, hint] = key.split("|"); return { label, hint, ...b, revenue: cents(b.revenue) }; })
    .sort((a, b) => b.revenue - a.revenue || b.made - a.made || b.visits - a.visits);
  const list = (map: Map<string, Group>) => [...map.values()].sort((a, b) => b.made - a.made);
  return {
    days, totals: { ...totals, revenue: cents(totals.revenue) }, screens, origins: [...origins].map(([label, total]) => ({ label, total })).sort((a, b) => b.total - a.total), withDuo, returning, invite: waiting?.total ?? 0,
    refunds: { count: refunds?.total ?? 0, value: (refunds?.cents ?? 0) / 100 },
    byAd: rows(byAd).slice(0, 50), bySource: rows(bySource), byDay: rows(byDay).sort((a, b) => b.label.localeCompare(a.label)),
    boxes: list(groups.box), words: list(groups.word),
    sexes: SEX_LABELS.map((label) => groups.sex.get(label)).filter((g): g is Group => Boolean(g)),
    ages: AGES.map(([, label]) => groups.age.get(label)).filter((g): g is Group => Boolean(g)), states: list(groups.state).slice(0, 12),
    products: [...products.values()].map((p) => ({ ...p, revenue: cents(p.revenue) })).sort((a, b) => b.revenue - a.revenue),
    meta: { pixel: Boolean(readEnv("META_PIXEL_ID")), capi: Boolean(readEnv("META_PIXEL_ID") && readEnv("META_CAPI_TOKEN")) },
  };
}
