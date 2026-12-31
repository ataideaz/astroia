import { checkAdmin } from "../../../../lib/admin-auth";
import { giftPanel } from "../../../../lib/gift-panel";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await checkAdmin(request);
  if (denied) return denied;
  const days = Math.min(365, Math.max(1, Number(new URL(request.url).searchParams.get("dias")) || 30));
  return Response.json(await giftPanel(days), { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
