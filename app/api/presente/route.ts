import { limitRequest } from "../../../lib/guest-reports";
import { cleanGift, exampleGift, giftView, openGift, removeGift, saveGift } from "../../../lib/gift";
import { validTestPass } from "../../../lib/test-pass";
export const dynamic = "force-dynamic";

// Piloto: criar só com o passe de teste do painel. Abrir, só com o link do presente.
export async function POST(request: Request) {
  const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  try {
    if (Number(request.headers.get("content-length") ?? 0) > 1500000) throw new Error("As fotos ficaram grandes demais. Tire uma e tente de novo.");
    const raw = await request.text();
    if (raw.length > 1500000) throw new Error("As fotos ficaram grandes demais. Tire uma e tente de novo.");
    const body = JSON.parse(raw) as { action?: string; pass?: string; id?: string; key?: string; gift?: unknown };
    await limitRequest(request, "gift", 300);
    if (body.action === "example") return json({ view: exampleGift() });
    if (body.action === "open") return json({ view: await openGift(body.id) });
    if (body.action === "remove") { await removeGift(body.id, body.key); return json({ ok: true }); }
    if (!(await validTestPass(body.pass))) return json({ error: "Esta página ainda é um teste. Abra pelo link criado no painel.", closed: true }, 403);
    if (body.action === "pass") return json({ ok: true });
    const gift = cleanGift(body.gift);
    if (body.action === "preview") return json({ view: giftView(gift) });
    if (body.action === "create") return json(await saveGift(gift));
    throw new Error("Pedido inválido.");
  } catch (error) {
    return json({ error: error instanceof Error && !(error instanceof SyntaxError) ? error.message : "Não deu certo agora. Tente de novo." }, 400);
  }
}
