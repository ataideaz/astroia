/** Onde um pedido parou, pelo que o Mercado Pago respondeu. Os nomes de cada passo ficam em app/painel/parts.tsx (PAY). */
export function payStep(status: string, provider: string | null, hasPayment: boolean, at: number) {
  const s = hasPayment ? provider || status : provider;
  // O Pix vale 24 horas (até 31/12/2026 valia 30 minutos); a folga cobre o aviso do Mercado Pago que chega depois.
  const life = at > Date.parse("2026-12-31T12:00:00Z") ? 24 * 3600000 : 30 * 60000;
  return s === "pending" ? (Date.now() - at > life + 60000 ? "pix_expired" : "pix_open")
    : s === "cancelled" || s === "expired" ? "pix_expired"
    : s === "rejected" ? "card_refused"
    : s === "in_process" || s === "in_mediation" || s === "authorized" ? "reviewing"
    : s === "refunded" || s === "charged_back" ? "refunded"
    : s === "pix_error" || s === "card_error" ? s : "form";
}
