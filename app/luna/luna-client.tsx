"use client";

import { useEffect, useRef, useState } from "react";
import { DirectPayment, type PixInfo } from "../direct-payment";
import { adSignals, confirmPendingPurchase, currentAttribution, metaEvent, openCookiePreferences, rememberAttribution, rememberPendingPurchase, setTrackingReport, trackFunnel } from "../../lib/ad-tracking";
import { startLuna } from "./game.js";
import { MARKUP } from "./markup";
import "./luna.css";

type Item = "luna" | "duo";
type Report = { email: string; owned: Record<Item, boolean>; prices: Record<Item, number> };
type Game = { token: () => string; report: () => Report; check: (refresh: boolean) => Promise<boolean> };
type Order = { orderId: string; items: Item[]; email: string; amount: number; publicKey: string; pix: PixInfo | null; card: boolean };

const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const EMAIL_KEY = "astroia-email";
const stored = (key: string) => { try { return window.localStorage.getItem(key) || ""; } catch { return ""; } };

export default function LunaClient() {
  const game = useRef<Game | null>(null);
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [want, setWant] = useState<Item[] | null>(null);
  const [duo, setDuo] = useState(false);
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Continua conferindo o pagamento mesmo com a janela fechada (até 40 minutos).
  const [waitingSince, setWaitingSince] = useState(0);

  useEffect(() => {
    // Links antigos (#report=..., #criar) abrem na página dos mapas.
    if (/^#(report=|criar)/.test(window.location.hash)) { window.location.replace(`/mapa${window.location.search}${window.location.hash}`); return; }
    if (game.current) return;
    rememberAttribution();
    const owned = () => { const report = game.current?.report(); if (report) confirmPendingPurchase(report.owned); };
    game.current = startLuna({
      email: () => stored(EMAIL_KEY),
      setEmail: (value: string) => { try { window.localStorage.setItem(EMAIL_KEY, value); } catch { /* sem armazenamento */ } },
      hasOldMaps: () => stored("astroia-device-maps-v1").length > 4,
      attribution: currentAttribution,
      started: (token: string) => { setTrackingReport(token); metaEvent("Lead", { content_name: "luna-2027" }); },
      opened: (token: string) => { setTrackingReport(token); window.setTimeout(owned, 0); },
      reset: () => { setTrackingReport(""); setOrder(null); setWaitingSince(0); },
      seen: () => trackFunnel("offer_view"),
      buy: (items: Item[]) => {
        const report = game.current?.report();
        if (!report) return;
        setWant(items); setDuo(items.includes("duo")); setEmail(report.email); setError("");
        trackFunnel("offer_open");
        metaEvent("AddToCart", { currency: "BRL", value: items.reduce((sum, id) => sum + report.prices[id], 0) / 100, content_ids: items, content_type: "product" });
      },
    }) as Game;
  }, []);

  useEffect(() => {
    if (want && !dialog.current?.open) dialog.current?.showModal();
    if (!want && dialog.current?.open) dialog.current.close();
  }, [want]);

  async function check(refresh: boolean) {
    const opened = await game.current?.check(refresh).catch(() => false);
    if (!opened) return;
    setWant(null); setOrder(null); setWaitingSince(0);
    const report = game.current?.report();
    if (report) confirmPendingPurchase(report.owned);
  }
  useEffect(() => {
    if (!waitingSince) return;
    let round = 0;
    const timer = window.setInterval(() => {
      if (Date.now() - waitingSince > 40 * 60000) { setWaitingSince(0); return; }
      // O aviso do Mercado Pago libera sozinho; de vez em quando pergunta direto a ele.
      if (document.visibilityState === "visible") void check(++round % 4 === 0);
    }, 4000);
    const back = () => { if (document.visibilityState === "visible") void check(true); };
    document.addEventListener("visibilitychange", back);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", back); };
  }, [waitingSince]);

  const report = game.current?.report();
  const items: Item[] = !want ? [] : want.includes("luna") && duo ? ["luna", "duo"] : want;
  const total = report ? items.reduce((sum, id) => sum + report.prices[id], 0) : 0;

  async function pay(method: "pix" | "card" | "redirect") {
    if (busy) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setError("Confira o seu e-mail."); return; }
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/luna/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: game.current?.token(), items: order?.items ?? items, email: email.trim(), attribution: currentAttribution(), ad: adSignals(), pix: method === "pix", mode: method === "redirect" ? "redirect" : undefined }),
      });
      const result = await response.json() as Omit<Order, "card"> & { error?: string; approved?: boolean; checkoutUrl?: string };
      if (!response.ok) throw new Error(result.error || "Não foi possível iniciar a compra.");
      const value = order?.amount ?? total / 100;
      rememberPendingPurchase(result.orderId, value, order?.items ?? items);
      if (!order) metaEvent("InitiateCheckout", { currency: "BRL", value, content_ids: items, content_type: "product" });
      if (method === "redirect" && result.checkoutUrl) { window.location.href = result.checkoutUrl; return; }
      setWaitingSince(Date.now());
      if (result.approved) { await check(true); return; }
      setOrder({ ...result, card: method === "card" });
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Não foi possível iniciar a compra.");
    } finally { setBusy(false); }
  }

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: MARKUP }} suppressHydrationWarning />
      <div id="cookie-slot" />
      <footer className="foot">
        <a href="/termos">Termos e garantia</a><a href="/privacidade">Privacidade</a>
        <button type="button" onClick={openCookiePreferences}>Cookies</button>
        <a href="mailto:contato@meuastroia.com.br">Fale com a gente</a>
        <p>Astrologia para diversão e autoconhecimento. Não prevê o futuro.</p>
      </footer>
      <dialog id="buy" ref={dialog} onClose={() => { setWant(null); setOrder(null); }} aria-labelledby="buy-title">
        {want && report && !order ? (
          <>
            <h2 id="buy-title">{want.includes("luna") ? "Seu 2027 inteiro" : "Nós dois em 2027"}</h2>
            {want.includes("luna") ? (
              <label className="ex">
                <input type="checkbox" checked={duo} onChange={(event) => setDuo(event.target.checked)} />
                <span><b>Levar também o Nós dois, + {brl(report.prices.duo)}</b><br />O que une você e quem você ama, e o melhor período para os dois.</span>
              </label>
            ) : null}
            <ul>
              {items.map((id) => <li className="ln" key={id}><span>{id === "luna" ? "2027 completo" : "Nós dois"}</span><span>{brl(report.prices[id])}</span></li>)}
              <li className="ln tot"><span>Total</span><span>{brl(total)}</span></li>
            </ul>
            <label className="fld">Seu e-mail
              <input type="email" inputMode="email" autoComplete="email" maxLength={180} value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            {error ? <p className="bad" role="alert">{error}</p> : null}
            <button className="go" type="button" disabled={busy} onClick={() => pay("pix")}>{busy ? "Preparando..." : `Pagar ${brl(total)} com Pix`}</button>
            <button className="txt" type="button" disabled={busy} onClick={() => pay("card")}>Prefiro cartão</button>
            <p className="note">Pagamento único pelo Mercado Pago, sem assinatura. Garantia de 7 dias.</p>
          </>
        ) : null}
        {order ? (
          <>
            {error ? <p className="bad" role="alert">{error}</p> : null}
            <DirectPayment
              key={order.orderId}
              publicKey={order.publicKey} amount={order.amount} email={order.email} orderId={order.orderId}
              reportToken={game.current?.token() ?? ""} autoPix={!order.card} initialPix={order.pix}
              onApproved={() => void check(true)} onPix={() => setWaitingSince(Date.now())} onFallback={() => void pay("redirect")}
            />
          </>
        ) : null}
        <button className="txt" type="button" onClick={() => setWant(null)}>Voltar</button>
      </dialog>
    </>
  );
}
