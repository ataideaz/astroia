import { attachOrder, isOpenStatus, limitRequest } from "../../../lib/guest-reports";
import { cleanGift, exampleGift, giftView } from "../../../lib/gift";
import { checkOwn, giftOpen, giftOrders, giftState, openGift, refreshGift, removeGift, saveGift } from "../../../lib/gift-orders";
import { validTestPass } from "../../../lib/test-pass";
import { paymentsEnabled } from "../../../lib/asaas";
import { productPrice } from "../../../lib/products";
import { normalizedEmail } from "../../../lib/site-auth";
import { cleanAdSignals, cleanAttribution } from "../../../lib/attribution";
import { recordSiteEvent } from "../../../lib/site-events";
export const dynamic = "force-dynamic";

type Body = { action?: string; pass?: string; id?: string; own?: string; gift?: unknown; refresh?: boolean; full?: boolean; email?: string; pix?: boolean; mode?: string; attribution?: unknown; ad?: unknown };

export async function POST(request: Request) {
  const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  try {
    if (Number(request.headers.get("content-length") ?? 0) > 1500000) throw new Error("As fotos ficaram grandes demais. Tire uma e tente de novo.");
    const raw = await request.text();
    if (raw.length > 1500000) throw new Error("As fotos ficaram grandes demais. Tire uma e tente de novo.");
    const body = JSON.parse(raw) as Body;

    // Quem recebe, e quem criou acompanhando o próprio presente: funciona mesmo com a criação fechada.
    if (body.action === "state") {
      await limitRequest(request, "gift-state", 1500);
      checkOwn(body.own);
      if (body.refresh) { await limitRequest(request, "gift-check", 400); await refreshGift(body.own); }
      return json(await giftState(body.own, body.full === true));
    }
    await limitRequest(request, "gift", 300);
    if (body.action === "example") return json({ view: exampleGift(), open: giftOpen() });
    if (body.action === "open") return json({ view: await openGift(body.id), open: giftOpen() });
    if (body.action === "remove") { checkOwn(body.own); await removeGift(body.own); return json({ ok: true }); }

    const test = body.pass ? await validTestPass(body.pass) : false;
    if (!test && !giftOpen()) return json({ error: "Esta página ainda é um teste. Abra pelo link criado no painel.", closed: true }, 403);
    if (body.action === "start") return json({ price: productPrice("gift"), test });
    if (body.action === "preview") return json({ view: giftView(cleanGift(body.gift)) });
    checkOwn(body.own);
    if (body.action === "free") {
      if (!test) throw new Error("Pedido inválido.");
      await saveGift(body.own, cleanGift(body.gift), true);
      return json(await giftState(body.own));
    }
    if (body.action === "save") {
      // Corrigir um presente que já está no ar. O prazo não muda.
      if (!(await giftState(body.own) as { id?: string }).id) throw new Error("Este presente ainda não está no ar.");
      await limitRequest(request, "gift-save", 60);
      await saveGift(body.own, cleanGift(body.gift));
      return json(await giftState(body.own));
    }
    if (body.action === "buy") return json(await buy(request, body, body.own, test));
    throw new Error("Pedido inválido.");
  } catch (error) {
    return json({ error: error instanceof Error && !(error instanceof SyntaxError) ? error.message : "Não deu certo agora. Tente de novo." }, 400);
  }
}

/** Compra do presente. Mesmo caminho da Luna: preço do servidor, Pix em um toque e pedido aberto reaproveitado. */
async function buy(request: Request, body: Body, own: string, test: boolean) {
  const mp = await import("../../../lib/mercado-pago");
  if (!paymentsEnabled() || !mp.directCheckoutEnabled()) throw new Error("O pagamento está desligado no momento. Tente mais tarde.");
  const email = normalizedEmail(body.email);
  if (!email) throw new Error("Confira o seu e-mail.");
  const orders = await giftOrders(own);
  await limitRequest(request, "gift-save", 60);
  if (body.gift) await saveGift(own, cleanGift(body.gift));
  // Nunca cobra duas vezes o mesmo presente.
  if (orders.some((o) => o.status === "approved")) return { paid: true };
  const state = await giftState(own, true);
  if (!state.found) throw new Error("O presente não foi guardado. Volte e tente de novo.");
  if (state.id) return { paid: true };

  const amount = productPrice("gift"), redirect = body.mode === "redirect", attribution = cleanAttribution(body.attribution);
  const names = `${state.gift!.from} para ${state.gift!.to}`;
  let orderId = "", checkoutUrl = "";
  const open = orders.find((o) => isOpenStatus(o.status) && o.checkout_url && (o.checkout_url === "direct") !== redirect && o.amount_cents === amount);
  if (open) { orderId = open.order_id; checkoutUrl = open.checkout_url!; } else {
    await limitRequest(request, "checkout", 30);
    const input = { items: ["gift" as const], customerEmail: email, personName: names };
    const created = redirect ? await mp.createPaymentPreference({ ...input, reportToken: own, linkName: "gift" }) : { ...(await mp.createDirectOrder(input)), checkoutUrl: "direct" };
    orderId = created.orderId; checkoutUrl = created.checkoutUrl;
    await attachOrder(own, orderId, checkoutUrl, ["gift"], {
      attribution: Object.values(attribution).some((value) => value !== undefined) ? attribution : null,
      signals: cleanAdSignals(body.ad), ip: request.headers.get("cf-connecting-ip") || undefined, userAgent: request.headers.get("user-agent")?.slice(0, 400) || undefined,
    });
    if (!test) await recordSiteEvent("gift_4", attribution);
  }
  if (redirect) return { orderId, checkoutUrl };
  let paid: Awaited<ReturnType<typeof mp.payDirectOrder>> | null = null;
  // Se o Pix falhar aqui, o navegador tenta de novo por /api/pay.
  if (body.pix === true) { try { paid = await mp.payDirectOrder(orderId, { payment_method_id: "pix", payer: { email } }); } catch { paid = null; } }
  return { orderId, email, amount: amount / 100, publicKey: mp.mercadoPagoPublicKey(), approved: paid?.approved ?? false, pix: paid?.pix ?? null };
}
