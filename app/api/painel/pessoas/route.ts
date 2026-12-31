import { env } from "cloudflare:workers";
import { checkAdmin } from "../../../../lib/admin-auth";
import { cleanAttribution, dayInBrazil, sourceOf } from "../../../../lib/attribution";
import { LUNA_SINCE } from "../../../../lib/site-events";
import { BOX_NAMES } from "../../../../lib/luna";
export const dynamic = "force-dynamic";

// Dados pessoais dos clientes, só para o dono do AstroIA (protegido pela ADMIN_KEY).
// Mostra o mínimo necessário: nada de data, hora ou cidade de nascimento.
const LAUNCH = Date.parse("2026-10-22T15:00:00Z");

/** Campanha e anúncio (utm_campaign / utm_content) de onde a pessoa veio. */
function campaignOf(json: string | null, nested = false) {
  if (!json) return { campaign: null as string | null, ad: null as string | null };
  try {
    const raw = JSON.parse(json);
    const a = cleanAttribution(nested ? raw?.attribution : raw);
    return { campaign: a.campaign ?? null, ad: a.content ?? null };
  } catch { return { campaign: null, ad: null }; }
}

function source(json: string | null, nested = false) {
  if (!json) return "direto";
  try {
    const raw = JSON.parse(json);
    return sourceOf(cleanAttribution(nested ? raw?.attribution : raw));
  } catch { return "direto"; }
}

/** Onde parou o último pedido da pessoa. Sai do que o Mercado Pago respondeu. */
function payStep(raw: string | null): { step: string; at: number; items: string } | null {
  if (!raw) return null;
  const o = JSON.parse(raw) as { status: string; provider: string | null; paid_id: number; at: number; items: string };
  const s = o.paid_id ? o.provider || o.status : o.provider;
  // O Pix vale 24 horas (até 31/12/2026 valia 30 minutos); a folga cobre o aviso do Mercado Pago que chega depois.
  const life = o.at > Date.parse("2026-12-31T12:00:00Z") ? 24 * 3600000 : 30 * 60000;
  const step = s === "pending" ? (Date.now() - o.at > life + 60000 ? "pix_expired" : "pix_open")
    : s === "cancelled" || s === "expired" ? "pix_expired"
    : s === "rejected" ? "card_refused"
    : s === "in_process" || s === "in_mediation" || s === "authorized" ? "reviewing"
    : s === "refunded" || s === "charged_back" ? "refunded"
    : s === "pix_error" || s === "card_error" ? s : "form";
  return { step, at: o.at, items: o.items };
}

export async function GET(request: Request) {
  const denied = await checkAdmin(request);
  if (denied) return denied;
  const url = new URL(request.url);
  const days = Math.min(365, Math.max(1, Number(url.searchParams.get("dias")) || 30));
  const fromDay = dayInBrazil(Date.now() - (days - 1) * 86400000);
  // Arquivo dos mapas antigos: sempre inteiro. Luna: só o período escolhido.
  const old = url.searchParams.get("fase") === "antiga";
  const from = old ? LAUNCH : Math.max(LUNA_SINCE, Date.parse(`${fromDay}T03:00:00Z`));
  const ofPhase = old ? "COALESCE(json_extract(gr.analysis_json, '$.kind'), '') <> 'luna'" : "json_extract(gr.analysis_json, '$.kind') = 'luna'";
  const otherPhase = old ? "json_extract(g.analysis_json, '$.kind') = 'luna'" : "COALESCE(json_extract(g.analysis_json, '$.kind'), '') <> 'luna'";
  const salePhase = old ? "(po.offer_mode NOT LIKE '%luna%' AND po.offer_mode NOT LIKE '%duo%')" : "(po.offer_mode LIKE '%luna%' OR po.offer_mode LIKE '%duo%')";

  const sales = await env.DB.prepare(
    `SELECT po.id, po.customer_email, po.person_name, po.offer_mode, po.amount_cents, po.status,
            COALESCE(po.approved_at, po.updated_at) AS at, ro.attribution_json AS ro_attr, gr.attribution_json AS gr_attr
     FROM payment_orders po
     LEFT JOIN report_orders ro ON ro.order_id = po.id
     LEFT JOIN guest_reports gr ON gr.token_hash = ro.token_hash
     WHERE po.status IN ('approved', 'refunded', 'charged_back') AND COALESCE(po.approved_at, po.updated_at) >= ? AND po.excluded_at IS NULL AND gr.excluded_at IS NULL AND ${salePhase}
     ORDER BY at DESC LIMIT 1000`,
  ).bind(from).all<{ id: string; customer_email: string | null; person_name: string | null; offer_mode: string; amount_cents: number; status: string; at: number; ro_attr: string | null; gr_attr: string | null }>();

  const maps = await env.DB.prepare(
    `SELECT gr.token_hash AS id, gr.created_at AS at,
            json_extract(gr.request_json, '$.name') AS name,
            json_extract(gr.request_json, '$.email') AS email,
            json_extract(gr.request_json, '$.marketingConsent') AS consent,
            json_extract(gr.request_json, '$.recipientType') AS recipient,
            gr.attribution_json AS attr, json_extract(gr.analysis_json, '$.box') AS box,
            lower(json_extract(gr.request_json, '$.email')) IN (SELECT lower(json_extract(g.request_json, '$.email')) FROM guest_reports g WHERE g.excluded_at IS NULL AND json_extract(g.request_json, '$.email') IS NOT NULL AND ${otherPhase}) AS other_phase,
            (SELECT GROUP_CONCAT(ro.items, '|') FROM report_orders ro JOIN payment_orders po ON po.id = ro.order_id
              WHERE ro.token_hash = gr.token_hash AND po.status = 'approved' AND po.excluded_at IS NULL) AS bought,
            (SELECT COUNT(*) FROM report_orders ro WHERE ro.token_hash = gr.token_hash) AS checkouts,
            (SELECT json_object('status', po.status, 'provider', po.provider_status, 'paid_id', po.provider_payment_id IS NOT NULL, 'at', po.updated_at, 'items', po.offer_mode)
              FROM report_orders ro JOIN payment_orders po ON po.id = ro.order_id
              WHERE ro.token_hash = gr.token_hash ORDER BY po.updated_at DESC LIMIT 1) AS last_order,
            gr.offer_viewed_at AS viewed, gr.offer_opened_at AS opened, gr.offer_exit_at AS exited
     FROM guest_reports gr WHERE gr.created_at >= ? AND gr.excluded_at IS NULL AND ${ofPhase} ORDER BY gr.created_at DESC LIMIT 5000`,
  ).bind(from).all<{ id: string; at: number; name: string | null; email: string | null; consent: number | null; recipient: string | null; attr: string | null; box: number | null; other_phase: number | null; bought: string | null; checkouts: number; last_order: string | null; viewed: number | null; opened: number | null; exited: number | null }>();

  // Lista para promoções: só quem marcou que aceita receber e-mails e não cancelou.
  // Vem inteira, com "recent" para o período escolhido: a data que conta é a última entre aceitar e-mails e fazer a Luna.
  // A tela filtra por ela, menos em "Só o mapa antigo", que serve para convidar e fica sempre completa.
  const leads = await env.DB.prepare(
    `SELECT ml.email, ml.consented_at AS at, l.last AS luna_at,
            ml.email IN (SELECT lower(json_extract(g.request_json, '$.email')) FROM guest_reports g WHERE g.excluded_at IS NULL AND json_extract(g.request_json, '$.email') IS NOT NULL AND COALESCE(json_extract(g.analysis_json, '$.kind'), '') <> 'luna') AS old
     FROM marketing_leads ml
     LEFT JOIN (SELECT lower(json_extract(g.request_json, '$.email')) AS email, MAX(g.created_at) AS last FROM guest_reports g
       WHERE g.excluded_at IS NULL AND json_extract(g.request_json, '$.email') IS NOT NULL AND json_extract(g.analysis_json, '$.kind') = 'luna' GROUP BY 1) l ON l.email = ml.email
     WHERE ml.marketing_consent = 1 AND ml.revoked_at IS NULL AND ml.excluded_at IS NULL
       AND NOT EXISTS (SELECT 1 FROM marketing_suppressions ms WHERE ms.email = ml.email)
     ORDER BY MAX(ml.consented_at, COALESCE(l.last, 0)) DESC LIMIT 5000`,
  ).all<{ email: string; at: number; luna_at: number | null; old: number }>();
  const leadsTotal = await env.DB.prepare(
    `SELECT COUNT(*) AS total FROM marketing_leads ml
     WHERE ml.marketing_consent = 1 AND ml.revoked_at IS NULL AND ml.excluded_at IS NULL
       AND NOT EXISTS (SELECT 1 FROM marketing_suppressions ms WHERE ms.email = ml.email)`,
  ).first<{ total: number }>();

  return Response.json({
    sales: sales.results.map((s) => ({
      at: s.at, email: s.customer_email, name: s.person_name, items: s.offer_mode, value: s.amount_cents / 100,
      status: s.status, order: s.id, source: s.ro_attr ? source(s.ro_attr, true) : source(s.gr_attr),
      ...(s.ro_attr && campaignOf(s.ro_attr, true).campaign ? campaignOf(s.ro_attr, true) : campaignOf(s.gr_attr)),
    })),
    maps: maps.results.map((m) => {
      const items = new Set((m.bought || "").split("|").flatMap((part) => { try { return JSON.parse(part) as string[]; } catch { return []; } }));
      return {
        id: m.id, at: m.at, name: m.name, email: m.email || null, consent: m.consent === 1, recipient: m.recipient || "self",
        source: source(m.attr), ...campaignOf(m.attr), bought: [...items].join("+"), checkout: m.checkouts > 0, pay: payStep(m.last_order), box: m.box === null ? null : BOX_NAMES[m.box] ?? null, otherPhase: Boolean(m.other_phase), viewed: Boolean(m.viewed), opened: Boolean(m.opened), exited: Boolean(m.exited),
      };
    }),
    leads: leads.results.map((l) => ({ email: l.email, at: l.at, luna: l.luna_at !== null, old: Boolean(l.old), last: Math.max(l.at, l.luna_at ?? 0), recent: Math.max(l.at, l.luna_at ?? 0) >= Date.parse(`${fromDay}T03:00:00Z`) })),
    leadsTotal: leadsTotal?.total ?? 0,
  }, { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
