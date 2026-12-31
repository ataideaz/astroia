"use client";

import { useEffect, useRef, useState } from "react";
import { DirectPayment, type PixInfo } from "../direct-payment";
import { adSignals, confirmPendingPurchase, currentAttribution, metaEvent, openCookiePreferences, rememberAttribution, rememberPendingPurchase, setTestPass, setTrackingReport, testPass, trackFunnel, trackOrigin, trackScreen } from "../../lib/ad-tracking";
import { startLuna } from "./game.js";
import { MARKUP } from "./markup";
import "./luna.css";

type Item = "luna" | "duo";
type Sample = { month: string; days: string[][]; weeks: string[][]; tasks: string[] };
type Waiting = { items: Item[]; amount: number };
type Report = { name: string; email: string; owned: Record<Item, boolean>; prices: Record<Item, number>; waiting?: Waiting | null; box?: number | null; hook?: { sample?: Sample | null } | null };
type Game = { token: () => string; report: () => Report; check: (refresh: boolean) => Promise<boolean>; free: (items: Item[]) => Promise<unknown> };
type Order = { orderId: string; items: Item[]; email: string; amount: number; publicKey: string; pix: PixInfo | null; card: boolean };

// Sempre o mesmo objeto: com um novo a cada render, o React reescreve o HTML e apaga a tela do jogo.
const HTML = { __html: MARKUP };

const THEMES = [["Amor", "#ffc4db"], ["Dinheiro", "#a8e6b4"], ["Carreira", "#ffe18a"], ["Projetos", "#ffc48f"], ["Família", "#dfc2ff"], ["Virada", "#b5e2fb"], ["Bem-estar", "#a8eadf"], ["Viagens", "#bfc9ff"], ["Estudos", "#ffbdb4"], ["Sorte", "#def39a"]];
/** O que a Luna fala, conforme o lugar em que a pessoa tocou. Fala da leitura, nunca promete resultado. */
const TALK: Record<string, string> = {
  t0: "quer ver o que os astros dizem sobre o seu amor em 2027?",
  t1: "vem ver os meses em destaque na sua leitura sobre dinheiro!",
  t2: "quer ver as tendências da sua carreira em 2027?",
  t9: "quer conhecer as datas especiais da sua leitura de 2027?",
};
const talk = (name: string, from: { at: string; month: string }) => {
  const theme = from.at[0] === "t" ? THEMES[Number(from.at[1])]?.[0] : "";
  const line = TALK[from.at] ?? (from.month ? `quer descobrir por que ${from.month} se destaca na sua leitura?` : theme ? `eu ainda tenho muito para te contar sobre ${theme.toLowerCase()} em 2027!` : "eu ainda tenho muito para te contar sobre 2027!");
  return name ? `${name}, ${line}` : line[0].toUpperCase() + line.slice(1);
};
const DUO_SEEN = "astroia-duo-convite";
function DuoList() {
  return (
    <ul>
      <li><b>A química</b> e o jeito de amar de cada um</li>
      <li><b>Onde pega</b> e o que a pessoa precisa ouvir</li>
      <li><b>Os 3 melhores meses</b> e as datas para marcar</li>
      <li><b>Uma mensagem pronta</b> para mandar hoje</li>
    </ul>
  );
}
const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const EMAIL_KEY = "astroia-email";
const stored = (key: string) => { try { return window.localStorage.getItem(key) || ""; } catch { return ""; } };

export default function LunaClient() {
  const game = useRef<Game | null>(null);
  const dialog = useRef<HTMLDialogElement | null>(null);
  const title = useRef<HTMLHeadingElement | null>(null);
  const [want, setWant] = useState<Item[] | null>(null);
  const [from, setFrom] = useState({ at: "b", month: "" });
  const [owl, setOwl] = useState("");
  // Convite para o Nós dois, uma vez, logo depois do pagamento aprovado.
  const [invite, setInvite] = useState(false);
  const [email, setEmail] = useState("");
  // Pix gerado e não pago: a pessoa volta direto para o código.
  const [waiting, setWaiting] = useState<Waiting | null>(null);
  const resumed = useRef(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [test, setTest] = useState(false);
  // Continua conferindo o pagamento mesmo com a janela fechada (até 40 minutos).
  const [waitingSince, setWaitingSince] = useState(0);

  useEffect(() => {
    // Links antigos (#report=..., #criar) abrem na página dos mapas.
    if (/^#(report=|criar)/.test(window.location.hash)) { window.location.replace(`/mapa${window.location.search}${window.location.hash}`); return; }
    if (game.current) return;
    // Link de teste do dono (#teste=...): guarda o passe e deixa no endereço, para o modo teste
    // continuar em aba privada, favorito ou atalho do celular. No modo teste não há Pixel.
    const pass = /^#teste=([a-f0-9]{64})$/.exec(window.location.hash)?.[1];
    if (pass) setTestPass(pass);
    else if (testPass() && !window.location.hash) window.history.replaceState(null, "", `/?modo=teste#teste=${testPass()}`);
    setTest(Boolean(testPass()));
    rememberAttribution();
    const owned = () => { const report = game.current?.report(); if (report) confirmPendingPurchase(report.owned); };
    game.current = startLuna({
      pass: testPass(),
      email: () => stored(EMAIL_KEY),
      setEmail: (value: string) => { try { window.localStorage.setItem(EMAIL_KEY, value); } catch { /* sem armazenamento */ } },
      hasOldMaps: () => stored("astroia-device-maps-v1").length > 4,
      attribution: currentAttribution,
      started: (token: string) => { setTrackingReport(token); metaEvent("Lead", { content_name: "luna-2027" }); },
      opened: (token: string) => { setTrackingReport(token); window.setTimeout(() => { owned(); const left = game.current?.report()?.waiting ?? null; setWaiting(left); if (left && !resumed.current) { resumed.current = true; resume(left); } else inviteDuo(); }, 0); },
      reset: () => { setWaiting(null); setTrackingReport(""); setOrder(null); setWaitingSince(0); },
      screen: trackScreen,
      seen: () => { trackScreen(8); trackFunnel("offer_view"); },
      buy: (items: Item[], at = "b", month = "") => {
        const report = game.current?.report();
        if (!report) return;
        setOwl(document.querySelector("#owl svg")?.outerHTML ?? ""); setFrom({ at, month });
        setWant(items); setEmail(report.email); setError("");
        if (items.includes("luna")) trackOrigin(at);
        trackScreen(9); trackFunnel("offer_open");
        metaEvent("AddToCart", { currency: "BRL", value: items.reduce((sum, id) => sum + report.prices[id], 0) / 100, content_ids: items, content_type: "product" });
      },
    }) as Game;
  }, []);

  useEffect(() => {
    // O foco vai para o título: no e-mail, o teclado do celular abriria sozinho.
    if ((want || invite) && !dialog.current?.open) { dialog.current?.showModal(); title.current?.focus({ preventScroll: true }); }
    if (!want && !invite && dialog.current?.open) dialog.current.close();
    if (want || invite) dialog.current?.scrollTo(0, 0);
  }, [want, invite]);

  /** Já abriu o 2027 e não tem o Nós dois: convida uma vez só. */
  function inviteDuo() {
    const report = game.current?.report();
    if (!report?.owned.luna || report.owned.duo || stored(DUO_SEEN)) return;
    try { window.localStorage.setItem(DUO_SEEN, "1"); } catch { return; }
    setOwl(document.querySelector("#owl svg")?.outerHTML ?? ""); setEmail(report.email); setError(""); setInvite(true);
  }
  function takeDuo() {
    const report = game.current?.report();
    if (!report) return;
    setWant(["duo"]); setInvite(false); trackOrigin("duo");
    metaEvent("AddToCart", { currency: "BRL", value: report.prices.duo / 100, content_ids: ["duo"], content_type: "product" });
    // No modo teste a tela seguinte traz o botão de abrir sem pagar.
    if (!test) void pay("pix", undefined, report.email, ["duo"]);
  }

  async function check(refresh: boolean) {
    const opened = await game.current?.check(refresh).catch(() => false);
    if (!opened) return;
    trackScreen(11);
    setWant(null); setOrder(null); setWaitingSince(0); setWaiting(null);
    const report = game.current?.report();
    if (report) confirmPendingPurchase(report.owned);
    inviteDuo();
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

  /** Modo teste: abre sem pagar. O servidor só aceita com o passe e em mapa de teste. */
  async function openFree() {
    if (busy) return;
    setBusy(true); setError("");
    try {
      await game.current?.free(items);
      window.location.reload();
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Não deu certo agora."); setBusy(false); }
  }
  function restartTest() {
    ["astroia-luna-teste", "astroia-luna-teste-own"].forEach((key) => { try { window.localStorage.removeItem(key); } catch { /* ignora */ } });
    window.location.reload();
  }

  const report = game.current?.report();
  const peek = want?.includes("luna") && report?.box != null ? report.hook?.sample : null;
  const items: Item[] = want ?? [];
  const total = report ? items.reduce((sum, id) => sum + report.prices[id], 0) : 0;

  /** Reabre a compra no Pix que já existe, sem contar como compra nova. */
  function resume(left: Waiting) {
    const report = game.current?.report();
    if (!report) return;
    setWant(left.items); setEmail(report.email); setError("");
    void pay("pix", left, report.email);
  }

  async function pay(method: "pix" | "card" | "redirect", left?: Waiting, known?: string, only?: Item[]) {
    if (busy) return;
    const mail = (known ?? email).trim(), buying = only ?? left?.items ?? order?.items ?? items;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { setError("Confira o seu e-mail."); return; }
    setBusy(true); setError("");
    if (!left) trackScreen(10);
    try {
      const response = await fetch("/api/luna/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: game.current?.token(), items: buying, email: mail, attribution: currentAttribution(), ad: adSignals(), pix: method === "pix", mode: method === "redirect" ? "redirect" : undefined }),
      });
      const result = await response.json() as Omit<Order, "card"> & { error?: string; approved?: boolean; checkoutUrl?: string };
      if (!response.ok) throw new Error(result.error || "Não foi possível iniciar a compra.");
      const value = left?.amount ?? order?.amount ?? result.amount ?? total / 100;
      rememberPendingPurchase(result.orderId, value, buying);
      if (!order && !left) metaEvent("InitiateCheckout", { currency: "BRL", value, content_ids: buying, content_type: "product" });
      if (method === "redirect" && result.checkoutUrl) { window.location.href = result.checkoutUrl; return; }
      setWaitingSince(Date.now());
      if (result.approved) { await check(true); return; }
      if (result.pix) setWaiting({ items: result.items, amount: result.amount });
      setOrder({ ...result, card: method === "card" });
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Não foi possível iniciar a compra.");
    } finally { setBusy(false); }
  }

  return (
    <>
      {test ? (
        <div className="tst"><b>Modo teste</b><button type="button" onClick={restartTest}>Recomeçar</button><button type="button" onClick={() => { setTestPass(""); window.location.replace("/"); }}>Sair</button></div>
      ) : null}
      <div dangerouslySetInnerHTML={HTML} suppressHydrationWarning />
      <div id="cookie-slot" />
      <footer className="foot">
        <a href="/termos">Termos e garantia</a><a href="/privacidade">Privacidade</a>
        <button type="button" onClick={openCookiePreferences}>Cookies</button>
        <a href="mailto:contato@meuastroia.com.br">Fale com a gente</a>
        <p>Astrologia para diversão e autoconhecimento. Não prevê o futuro.</p>
      </footer>
      {waiting && !want ? (
        <div className="pixw"><span><b>Seu Pix está esperando</b>{brl(Math.round(waiting.amount * 100))}, é só terminar</span><button type="button" onClick={() => resume(waiting)}>Ver o código</button></div>
      ) : null}
      <dialog id="buy" ref={dialog} onClose={() => { setWant(null); setOrder(null); setInvite(false); }} aria-labelledby="buy-title" className={(want?.includes("luna") || invite) && !order ? "of10" : ""}>
        {invite && report && !want ? (
          <>
            <div className="lu"><div className="owl" aria-hidden="true" dangerouslySetInnerHTML={{ __html: owl }} /><p>Pagamento confirmado, {report.name}! Seu 2027 está aberto.</p></div>
            <div className="ofc">
              <h2 id="buy-title" ref={title} tabIndex={-1}>E vocês dois em 2027?</h2>
              <p className="sub">O <b>Nós dois</b> mostra você e quem você ama. É opcional.</p>
              <DuoList />
              <p className="once">Pagamento único, sem mensalidade</p>
              <button className="ylw" type="button" disabled={busy} onClick={takeDuo}>Quero o Nós dois por {brl(report.prices.duo)}</button>
              <button className="txt" type="button" onClick={() => setInvite(false)}>Agora não, ver meu 2027</button>
            </div>
          </>
        ) : null}
        {want?.includes("luna") && report && !order ? (
          <>
            <div className="lu"><div className="owl" aria-hidden="true" dangerouslySetInnerHTML={{ __html: owl }} /><p>{talk(report.name, from)}</p></div>
            <div className="ofc">
              <h2 id="buy-title" ref={title} tabIndex={-1}>Desbloqueie seu 2027 inteiro!</h2>
              <p className="sub">Não precisa escolher só um tema. Leve os 10!</p>
              <ul className="ten" aria-label="Os 10 temas que abrem juntos">
                {THEMES.map(([name, color], i) => <li key={name} className={from.at === `t${i}` ? "me10" : ""} style={{ background: color }}>{name}</li>)}
              </ul>
              <ul className="ok3">
                <li>10 temas com a sua leitura</li>
                <li>Meses e datas em destaque para você</li>
                <li>Planos por semana e desafios de 7 dias</li>
              </ul>
              {!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(report.email) || /e-mail/i.test(error) ? (
                <label className="fld">Seu e-mail
                  <input type="email" inputMode="email" autoComplete="email" maxLength={180} value={email} onChange={(event) => setEmail(event.target.value)} />
                </label>
              ) : null}
              <div className="payb">
                {error ? <p className="bad" role="alert">{error}</p> : null}
                {test ? <button className="txt" type="button" disabled={busy} onClick={openFree}>Abrir sem pagar (teste)</button> : null}
                <p className="once">Pagamento único, sem mensalidade <b>{brl(total)}</b></p>
                <button className="ylw" type="button" disabled={busy} onClick={() => pay("pix")}>{busy ? "Preparando o Pix..." : `Desbloquear tudo por ${brl(total)}`}</button>
                <small>Pix pelo Mercado Pago. Abre assim que o pagamento confirma. Garantia de 7 dias.</small>
              </div>
              <button className="txt" type="button" disabled={busy} onClick={() => pay("card")}>Prefiro cartão</button>
              {peek ? (
                <details className="peek">
                  <summary>Ver um exemplo do capítulo {THEMES[report.box ?? 0][0]}</summary>
                  <p><span>Exemplo ilustrativo, de outra data de nascimento</span></p>
                  <h3>Plano para {peek.month.toLowerCase()}</h3>{peek.weeks.map(([when, text]) => <p key={when}><b>{when}</b> {text}</p>)}
                  <h3>Desafio de 7 dias</h3>{peek.tasks.map((text, k) => <p key={text}><b>{k + 1}</b> {text}</p>)}
                </details>
              ) : null}
            </div>
          </>
        ) : null}
        {want && !want.includes("luna") && report && !order ? (
          <>
            <h2 id="buy-title" ref={title} tabIndex={-1}>Nós dois em 2027</h2>
            <label className="fld">Seu e-mail
              <input type="email" inputMode="email" autoComplete="email" maxLength={180} value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <ul><li className="ln"><span>Nós dois</span><span>{brl(report.prices.duo)}</span></li></ul>
            <div className="payb">
              {error ? <p className="bad" role="alert">{error}</p> : null}
              {test ? <button className="go" type="button" disabled={busy} onClick={openFree}>Abrir sem pagar (teste)</button> : null}
              <button className="pixb" type="button" disabled={busy} onClick={() => pay("pix")}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 22 12 12 22 2 12zM12 8 8 12l4 4 4-4z" /></svg>
                <span>{busy ? "Preparando..." : `Pagar ${brl(total)} com Pix`}<small>{busy ? "Só um instante" : "Mercado Pago, garantia de 7 dias"}</small></span>
              </button>
            </div>
            <button className="txt" type="button" disabled={busy} onClick={() => pay("card")}>Prefiro cartão</button>
          </>
        ) : null}
        {order ? (
          <>
            {error ? <p className="bad" role="alert">{error}</p> : null}
            <DirectPayment
              light
              key={order.orderId}
              publicKey={order.publicKey} amount={order.amount} email={order.email} orderId={order.orderId}
              reportToken={game.current?.token() ?? ""} autoPix={!order.card} initialPix={order.pix}
              onApproved={() => void check(true)} onCheck={() => check(true)} onPix={(info) => { setWaitingSince(Date.now()); if (info.code) setWaiting({ items: order.items, amount: order.amount }); }} onFallback={() => void pay("redirect")}
            />
          </>
        ) : null}
        {invite ? null : <button className="txt" type="button" onClick={() => setWant(null)}>Voltar</button>}
      </dialog>
    </>
  );
}
