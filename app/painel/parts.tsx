"use client";

import { useState } from "react";

export type People = {
  sales: Array<{ at: number; email: string | null; name: string | null; items: string; value: number; status: string; order: string; source: string; campaign?: string | null; ad?: string | null }>;
  maps: Array<{ id: string; at: number; name: string | null; email: string | null; consent: boolean; recipient: string; source: string; campaign?: string | null; ad?: string | null; bought: string; checkout: boolean; pay?: { step: string; at: number; items: string } | null; box?: string | null; otherPhase?: boolean; viewed?: boolean; opened?: boolean; exited?: boolean }>;
  leads: Array<{ email: string; at: number; luna: boolean; old: boolean; last: number; recent: boolean }>;
  leadsTotal?: number;
};
export const when = (t: number) => new Date(t).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
export const STATUS: Record<string, string> = { approved: "Pago", refunded: "Reembolsado", charged_back: "Contestado" };
/** Onde o pagamento parou, para quem clicou em pagar e não comprou. */
export const PAY: Record<string, string> = {
  pix_open: "Gerou o Pix, ainda vale", pix_expired: "Gerou o Pix e não pagou", card_refused: "Cartão recusado", reviewing: "Pagamento em análise",
  refunded: "Reembolsado", pix_error: "O Pix deu erro ao gerar", card_error: "O cartão deu erro ao enviar", form: "Saiu sem enviar o cartão",
};
export const RECIPIENT: Record<string, string> = { self: "Para si", child: "Filho(a)", partner: "Par", friend: "Amigo(a)", family: "Família", other: "Outra pessoa" };

export function downloadCsv(name: string, rows: Array<Array<string | number>>) {
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob); link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
export const LABEL: Record<string, string> = { map: "Mapa completo", compat: "Compatibilidade", name: "Numerologia do Nome", luna: "2027 completo", duo: "Nós dois", gift: "Presente de casal" };
export const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%` : "—");
export const items = (mode: string) => mode.split("+").map((i) => LABEL[i] || i).join(" + ");

export function TestButton({ onConfirm, label = "Marcar como teste", confirmLabel = "Sim, é teste" }: { onConfirm: () => Promise<void>; label?: string; confirmLabel?: string }) {
  const [step, setStep] = useState<"idle" | "confirm" | "busy">("idle");
  if (step === "busy") return <small>Salvando…</small>;
  if (step === "confirm") {
    return (
      <span className="pn-test-confirm">
        <button className="pn-link" onClick={async () => { setStep("busy"); await onConfirm(); setStep("idle"); }} type="button">{confirmLabel}</button>
        <button className="pn-link pn-muted" onClick={() => setStep("idle")} type="button">Cancelar</button>
      </span>
    );
  }
  return <button className="pn-link" onClick={() => setStep("confirm")} type="button">{label}</button>;
}

