import { limitRequest } from "../../../lib/guest-reports";
import { EMAIL_USED, canReturn, chooseBox, createLuna, emailUsed, getLuna, openForTest, publicLuna, returnToLuna, saveDuo } from "../../../lib/luna-reports";
import { normalizedEmail } from "../../../lib/site-auth";
import { cleanAttribution } from "../../../lib/attribution";
import { recordSiteEvent } from "../../../lib/site-events";
import { validTestPass } from "../../../lib/test-pass";
import { geoFromCf } from "../../../lib/br-geo";
export const dynamic = "force-dynamic";

type Body = { action?: string; token?: string; key?: string; pass?: string; items?: unknown; refresh?: boolean; name?: string; email?: string; consent?: boolean; birthDate?: string; picks?: number[]; card?: number; phase?: number; mate?: string; box?: number; attribution?: unknown };

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 6000) throw new Error("Solicitação muito grande.");
    const body = JSON.parse(raw) as Body;
    let token = body.token;
    // Passe de teste do dono (criado no painel). Um passe errado ou vencido nunca vira cadastro normal.
    let test = false;
    if (body.pass) {
      await limitRequest(request, "luna-pass", 600);
      test = await validTestPass(body.pass);
      if (!test) return Response.json({ error: "O link de teste venceu. Crie outro no painel.", expired: true }, { status: 403 });
    }

    if (body.action === "check" || body.action === "lead" || body.action === "start") {
      if (!test) await limitRequest(request, `luna-${body.action}`, 40);
      const email = normalizedEmail(body.email);
      if (!email) throw new Error("Confira o seu e-mail.");
      if (body.action === "check") {
        if (!test && (await emailUsed(email))) return Response.json({ error: EMAIL_USED, used: true, back: await canReturn(email) }, { status: 409 });
        return Response.json({ ok: true });
      }
      // Novidades: só com a caixinha marcada pela pessoa.
      if (body.action === "lead") {
        if (body.consent === true && !test) {
          const { saveMarketingLead } = await import("../../../lib/marketing-leads");
          await saveMarketingLead({ email, selectedTheme: "luna-2027" });
        }
        return Response.json({ ok: true });
      }
      const attribution = cleanAttribution(body.attribution);
      const geo = geoFromCf((request as Request & { cf?: { country?: string; regionCode?: string } }).cf);
      const made = await createLuna({ ...body, email, marketingConsent: body.consent }, attribution, geo, test);
      token = made.token;
      if (made.created && !test) await recordSiteEvent("map", attribution);
    } else if (body.action === "back") {
      // Já fez a Luna e não pagou: volta ao mesmo 2027. Poucas tentativas, para ninguém adivinhar a data.
      const email = normalizedEmail(body.email);
      if (!email) throw new Error("Confira o seu e-mail.");
      await limitRequest(request, "luna-back", 12);
      await limitRequest(request, "luna-back-email", 8, email);
      token = await returnToLuna(email, body.birthDate);
    } else if (body.action === "free") {
      if (!test) throw new Error("Pedido inválido.");
      await openForTest(token, body.items);
    } else if (body.action === "box") {
      await chooseBox(token, body.box);
    } else if (body.action === "duo") {
      if (!test) await limitRequest(request, "luna-duo", 30);
      await saveDuo(token, body);
    } else if (body.action !== "report") throw new Error("Pedido inválido.");

    let luna = await getLuna(token);
    if (body.refresh && luna.pendingOrderIds.length) {
      await limitRequest(request, "luna-check", 400);
      const { refreshPaymentOrder } = await import("../../../lib/mercado-pago");
      for (const orderId of luna.pendingOrderIds) {
        try { await refreshPaymentOrder(orderId); } catch { /* um pedido com problema não impede os outros */ }
      }
      luna = await getLuna(token);
    }
    return Response.json({ token, report: publicLuna(luna) }, { headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não deu certo agora." }, { status: 400 });
  }
}
