import { attachOrder, findOpenOrder, limitRequest } from "../../../../lib/guest-reports";
import { getLuna } from "../../../../lib/luna-reports";
import { normalizedEmail } from "../../../../lib/site-auth";
import { paymentsEnabled } from "../../../../lib/asaas";
import { orderTotal, type ProductId } from "../../../../lib/products";
import { cleanAdSignals, cleanAttribution } from "../../../../lib/attribution";
import { recordSiteEvent } from "../../../../lib/site-events";
export const dynamic = "force-dynamic";

// Compra da Luna: "luna" (2027 completo) e "duo" (Nós dois). O preço vem sempre do servidor.
export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 6000) throw new Error("Solicitação muito grande.");
    const body = JSON.parse(raw) as { token: string; email?: string; items?: unknown; attribution?: unknown; ad?: unknown; mode?: string; pix?: boolean };
    if (!paymentsEnabled()) throw new Error("O pagamento está desligado no momento. Tente mais tarde.");
    const mp = await import("../../../../lib/mercado-pago");
    if (!mp.directCheckoutEnabled()) throw new Error("O pagamento está desligado no momento. Tente mais tarde.");
    const luna = await getLuna(body.token);
    const email = normalizedEmail(body.email) || normalizedEmail(luna.email);
    if (!email) throw new Error("Confira o seu e-mail.");

    // Nunca cobra duas vezes a mesma coisa.
    const wanted = Array.isArray(body.items) ? body.items : [];
    const items = (["luna", "duo"] as const).filter((id) => wanted.includes(id) && !luna.owned[id]) as ProductId[];
    if (!items.length) throw new Error("Isso já está liberado para você.");
    if (items.includes("duo") && !items.includes("luna") && !luna.owned.luna) throw new Error("Nós dois abre junto com o 2027 completo.");

    const amount = orderTotal(items);
    const attribution = cleanAttribution(body.attribution);
    const redirect = body.mode === "redirect";
    let orderId = "", checkoutUrl = "";
    const open = await findOpenOrder(body.token, items);
    if (open && (open.checkout_url === "direct") !== redirect && (await mp.orderAmount(open.order_id)) === amount) {
      orderId = open.order_id; checkoutUrl = open.checkout_url ?? "";
    } else {
      await limitRequest(request, "checkout", 30);
      const created = redirect
        ? await mp.createPaymentPreference({ items, customerEmail: email, personName: luna.record.name, reportToken: body.token, linkName: "luna" })
        : { ...(await mp.createDirectOrder({ items, customerEmail: email, personName: luna.record.name })), checkoutUrl: "direct" };
      orderId = created.orderId; checkoutUrl = created.checkoutUrl;
      await Promise.all([
        attachOrder(body.token, orderId, checkoutUrl, items, {
          attribution: Object.values(attribution).some((value) => value !== undefined) ? attribution : null,
          signals: cleanAdSignals(body.ad),
          ip: request.headers.get("cf-connecting-ip") || undefined,
          userAgent: request.headers.get("user-agent")?.slice(0, 400) || undefined,
        }),
        luna.record.test ? null : recordSiteEvent("checkout", attribution),
      ]);
    }
    if (redirect) return Response.json({ orderId, checkoutUrl }, { headers: { "Cache-Control": "no-store" } });

    // Um toque = QR Code. Se falhar aqui, o navegador tenta de novo por /api/pay.
    let paid: Awaited<ReturnType<typeof mp.payDirectOrder>> | null = null;
    if (body.pix === true) {
      try { paid = await mp.payDirectOrder(orderId, { payment_method_id: "pix", payer: { email } }); } catch { paid = null; }
      if (paid?.pix && !("reused" in paid)) await recordSiteEvent("pix", attribution);
    }
    return Response.json({ orderId, items, email, amount: amount / 100, publicKey: mp.mercadoPagoPublicKey(), approved: paid?.approved ?? false, pix: paid?.pix ?? null }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível iniciar a compra." }, { status: 400 });
  }
}
