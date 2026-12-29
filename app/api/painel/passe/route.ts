import { checkAdmin } from "../../../../lib/admin-auth";
import { cancelTestPasses, createTestPass } from "../../../../lib/test-pass";
export const dynamic = "force-dynamic";

// Cria (ou cancela) o link do modo teste da Luna. Só com a chave do painel.
export async function POST(request: Request) {
  const denied = await checkAdmin(request);
  if (denied) return denied;
  const body = await request.json().catch(() => ({})) as { cancel?: boolean };
  if (body.cancel === true) { await cancelTestPasses(); return Response.json({ ok: true }); }
  return Response.json(await createTestPass(), { headers: { "Cache-Control": "no-store" } });
}
