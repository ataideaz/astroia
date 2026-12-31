"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DirectPayment, type PixInfo } from "../direct-payment";
import { adSignals, currentAttribution, rememberAttribution, trackGift } from "../../lib/ad-tracking";
import { ASKS, COLORS, GIFT_WORDS, VOUCHERS, WHO, type Color, type GiftInput, type GiftView } from "./gift-data";
import PrintCard from "./gift-card";
import Gift from "./gift-view";
import Owl from "./owl";

type Draft = Omit<GiftInput, "photos">;
const EMPTY: Draft = { from: "", to: "", fromBirth: "--", toBirth: "--", since: "--", fromColor: "teal", toColor: "pink", answers: {}, words: [], who: [], vouchers: [], letter: "" };
// OWN é a chave de quem criou: com ela o presente é corrigido, apagado e o link volta a aparecer. DONE guarda os já pagos.
const PASS = "astroia-presente-passe", DRAFT = "astroia-presente-rascunho", OWN = "astroia-presente-chave", DONE = "astroia-presente-feitos", EMAIL = "astroia-email";
type State = { found: boolean; id?: string; until?: number; to?: string; gift?: GiftInput; waiting?: boolean };
type Order = { orderId: string; email: string; amount: number; publicKey: string; pix: PixInfo | null; card: boolean };
type Done = { own: string; to: string; until: number };
const newOwn = () => Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dayOf = (time: number) => new Date(time).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const COLOR_NAME: Record<Color, string> = { teal: "Verde", pink: "Rosa", blue: "Azul", gold: "Dourada" };
const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* navegação privada */ } }, del: (k: string) => { try { localStorage.removeItem(k); } catch { /* navegação privada */ } } };

async function call<T>(body: object): Promise<T> {
  let response: Response;
  try { response = await fetch("/api/presente", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); } catch { throw new Error("A internet falhou. Confira a conexão e tente de novo."); }
  const result = await response.json().catch(() => ({ error: "Não deu certo agora. Tente de novo." })) as T & { error?: string };
  if (!response.ok) throw new Error(result.error || "Não deu certo agora. Tente de novo.");
  return result;
}

/** Diminui a foto no próprio aparelho antes de enviar. */
async function shrink(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    for (const [side, quality] of [[1000, 0.8], [900, 0.7], [760, 0.62], [600, 0.55]]) {
      const k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement("canvas");
      cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
      const c = cv.getContext("2d")!; c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(img, 0, 0, cv.width, cv.height);
      const data = cv.toDataURL("image/jpeg", quality);
      if (data.length < 290000) return data;
    }
    throw new Error("grande");
  } catch { throw new Error("Não consegui usar essa foto. Tente outra."); } finally { URL.revokeObjectURL(url); }
}

function DateField({ label, value, onChange, from }: { label: string; value: string; onChange: (v: string) => void; from: number }) {
  const [y = "", m = "", d = ""] = value.split("-"), last = new Date().getFullYear();
  const put = (a: string, b: string, c: string) => onChange(`${a}-${b}-${c}`), two = (n: number) => String(n).padStart(2, "0");
  return (
    <fieldset><legend>{label}</legend><div className="gf-date">
      <select aria-label="Dia" onChange={(e) => put(y, m, e.target.value)} value={d}><option value="">Dia</option>{Array.from({ length: 31 }, (_, i) => <option key={i} value={two(i + 1)}>{i + 1}</option>)}</select>
      <select aria-label="Mês" onChange={(e) => put(y, e.target.value, d)} value={m}><option value="">Mês</option>{MONTHS.map((x, i) => <option key={x} value={two(i + 1)}>{x}</option>)}</select>
      <select aria-label="Ano" onChange={(e) => put(e.target.value, m, d)} value={y}><option value="">Ano</option>{Array.from({ length: last - from + 1 }, (_, i) => <option key={i} value={last - i}>{last - i}</option>)}</select>
    </div></fieldset>
  );
}
const full = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

export default function GiftClient() {
  const [stage, setStage] = useState<"load" | "closed" | "form" | "view" | "buy" | "gift" | "ready">("load");
  const [step, setStep] = useState(0), [draft, setDraft] = useState<Draft>(EMPTY), [photos, setPhotos] = useState<string[]>([]);
  const [view, setView] = useState<GiftView | null>(null), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const [made, setMade] = useState<{ id: string; until: number } | null>(null), [note, setNote] = useState(""), [gone, setGone] = useState(false), [ask, setAsk] = useState(false);
  const [price, setPrice] = useState(0), [test, setTest] = useState(false), [open, setOpen] = useState(false), [email, setEmail] = useState(""), [order, setOrder] = useState<Order | null>(null), [since, setSince] = useState(0), [done, setDone] = useState<Done[]>([]);
  const own = useRef(""), saved = useRef(""), pass = useRef(""), area = useRef<HTMLTextAreaElement>(null), head = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const boot = async () => {
      const hash = window.location.hash, id = /^#p=([a-f0-9]{32})$/.exec(hash)?.[1], sent = /^#teste=([a-f0-9]{64})$/.exec(hash)?.[1];
      setError("");
      try {
        const show = async (body: object) => { const got = await call<{ view: GiftView; open: boolean }>(body); setView(got.view); setOpen(got.open); setStage("gift"); };
        if (id) return await show({ action: "open", id });
        if (hash === "#exemplo") return await show({ action: "example" });
        document.title = "Presente de casal | AstroIA"; rememberAttribution();
        // Volta do site do Mercado Pago, ou de uma visita anterior.
        const back = /^#gift=([a-f0-9]{64})/.exec(hash)?.[1];
        own.current = back ?? store.get(OWN) ?? "";
        if (back) store.set(OWN, back);
        if (hash) window.history.replaceState(null, "", window.location.pathname);
        try { const list = JSON.parse(store.get(DONE) ?? "[]") as Done[]; setDone(list.filter((x) => x.until > Date.now())); } catch { /* lista antiga */ }
        setEmail(store.get(EMAIL) ?? ""); pass.current = sent ?? store.get(PASS) ?? "";
        const state = own.current ? await call<State>({ action: "state", own: own.current, refresh: true, full: true }) : null;
        const start = await call<{ price: number; test: boolean }>({ action: "start", pass: pass.current }).catch((e: Error) => e);
        if (!(start instanceof Error)) { setPrice(start.price); setTest(start.test); if (start.test) store.set(PASS, pass.current); else trackGift(0); }
        if (state?.gift) { const { photos: pics, ...rest } = state.gift; setDraft({ ...EMPTY, ...rest }); setPhotos(pics); saved.current = JSON.stringify({ ...rest, photos: pics }); }
        // Presente pago continua acessível para quem criou, mesmo com a criação fechada.
        if (state?.id) { ready(state); return; }
        if (start instanceof Error) throw start;
        if (state?.waiting) { setStage("buy"); setSince(Date.now()); return; }
        if (!state?.gift) try { const old = JSON.parse(store.get(DRAFT) ?? "null") as Draft | null; if (old) setDraft({ ...EMPTY, ...old }); } catch { /* rascunho antigo */ }
        setStage("form");
      } catch (e) { setError(e instanceof Error ? e.message : "Não deu certo agora."); setStage("closed"); }
    };
    void boot(); const again = () => void boot(); window.addEventListener("hashchange", again);
    return () => window.removeEventListener("hashchange", again);
  }, []);

  /** Pagamento confirmado pelo servidor: mostra o link. */
  function ready(state: State) {
    if (!state.id || !state.until) return;
    const entry = { own: own.current, to: state.to ?? "", until: state.until };
    setDone((old) => { const list = [entry, ...old.filter((x) => x.own !== entry.own)].slice(0, 20); store.set(DONE, JSON.stringify(list)); return list; });
    setMade({ id: state.id, until: state.until }); setOrder(null); setSince(0); setError(""); setNote(""); setGone(false); setAsk(false); setStage("ready"); window.scrollTo(0, 0);
  }
  async function check(refresh: boolean) {
    const state = await call<State>({ action: "state", own: own.current, refresh }).catch(() => null);
    if (state?.id) ready(state);
  }
  useEffect(() => {
    if (!since || stage !== "buy") return;
    let round = 0;
    const timer = window.setInterval(() => {
      if (Date.now() - since > 40 * 60000) { setSince(0); return; }
      if (document.visibilityState === "visible") void check(++round % 4 === 0);
    }, 4000);
    const back = () => { if (document.visibilityState === "visible") void check(true); };
    document.addEventListener("visibilitychange", back);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", back); };
  }, [since, stage]);
  useEffect(() => { if (stage === "buy" && !test) trackGift(3); }, [stage, test]);
  const pair = useMemo<[Color, Color]>(() => [draft.fromColor, draft.toColor], [draft.fromColor, draft.toColor]);

  const set = (patch: Partial<Draft>) => setDraft((old) => { const next = { ...old, ...patch }; store.set(DRAFT, JSON.stringify(next)); return next; });
  const go = (n: number) => { if (n === 1 && !test) trackGift(1); setError(""); setStep(n); window.scrollTo(0, 0); setTimeout(() => head.current?.focus({ preventScroll: true }), 40); };
  const toggle = (list: number[], i: number) => (list.includes(i) ? list.filter((x) => x !== i) : list.length < 3 ? [...list, i] : list);
  const answered = ASKS.filter((a) => draft.answers[a.id]?.trim()).length;

  if (stage === "load") return <main className="gf-cover"><Owl color="teal" size={130} /><p role="status">Abrindo…</p></main>;
  if (stage === "closed") return <main className="gf-cover"><Owl color="teal" size={130} /><h1>Não consegui abrir</h1><p>{error}</p></main>;
  if ((stage === "gift" || stage === "view") && view) return <Gift make={stage === "gift" && open} onBack={stage === "view" ? () => { setError(""); setStage("form"); window.scrollTo(0, 0); } : undefined} onDone={stage === "view" && !made ? () => { setError(""); setStage("buy"); window.scrollTo(0, 0); } : undefined} view={view} />;

  const restart = () => { store.del(DRAFT); store.del(OWN); own.current = ""; saved.current = ""; setDraft(EMPTY); setPhotos([]); setMade(null); setOrder(null); setSince(0); setGone(false); setAsk(false); setNote(""); setStage("form"); go(0); };

  if (stage === "ready" && made) {
    const link = `${window.location.origin}/presente#p=${made.id}`, text = `${draft.to}, fiz uma coisa para você. Abre com calma: ${link}`;
    return (
      <main className="gf-form"><div className="gf-pair"><Owl color={draft.fromColor} mood="love" /><Owl color={draft.toColor} mood="happy" /></div>
        <h1>{gone ? "Presente apagado" : "O presente está pronto"}</h1>
        {gone ? <p>O link parou de funcionar e as fotos foram apagadas.</p> : <>
          <p>Mande quando {draft.to} estiver com tempo para abrir. O link funciona até <b>{dayOf(made.until)}</b>.</p>
          <a className="gf-go" href={`https://wa.me/?text=${encodeURIComponent(text)}`} rel="noreferrer" target="_blank">Mandar no WhatsApp</a>
          <button className="gf-alt" onClick={() => void navigator.clipboard.writeText(link).then(() => setNote("Link copiado.")).catch(() => setNote(link))} type="button">Copiar o link</button>
          <p className="gf-note" role="status">{note}</p>
          <h2>Para entregar em mãos</h2>
          <PrintCard colors={pair} from={draft.from} link={link} to={draft.to} />
          <a className="gf-txt" href={link} rel="noreferrer" target="_blank">Ver como {draft.to} vai ver</a>
          <button className="gf-txt" onClick={() => { setStage("form"); go(1); }} type="button">Corrigir alguma coisa</button>
          {ask ? <div className="gf-card"><p>Apagar o presente e as fotos? O link para de funcionar e não dá para desfazer.</p><button className="gf-alt" onClick={() => void call({ action: "remove", own: own.current }).then(() => { setDone((old) => { const list = old.filter((x) => x.own !== own.current); store.set(DONE, JSON.stringify(list)); return list; }); store.del(OWN); setGone(true); }).catch((e: Error) => { setNote(e.message); setAsk(false); })} type="button">Sim, apagar</button><button className="gf-txt" onClick={() => setAsk(false)} type="button">Não apagar</button></div> : <button className="gf-txt" onClick={() => setAsk(true)} type="button">Apagar este presente</button>}
        </>}
        <button className="gf-txt" onClick={restart} type="button">Fazer outro presente</button>
      </main>
    );
  }

  const pay = async (method: "pix" | "card" | "redirect") => {
    if (busy) return;
    const mail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { setError("Confira o seu e-mail."); return; }
    setBusy(true); setError(""); store.set(EMAIL, mail);
    if (!own.current) { own.current = newOwn(); store.set(OWN, own.current); }
    try {
      const gift = { ...draft, photos }, now = JSON.stringify(gift);
      const got = await call<Omit<Order, "card"> & { paid?: boolean; approved?: boolean; checkoutUrl?: string }>({ action: "buy", pass: pass.current, own: own.current, email: mail, pix: method === "pix", ...(method === "redirect" ? { mode: "redirect" } : {}), ...(now === saved.current ? {} : { gift }), attribution: currentAttribution(), ad: adSignals() });
      saved.current = now;
      if (got.checkoutUrl) { window.location.href = got.checkoutUrl; return; }
      if (got.paid || got.approved) { await check(true); return; }
      setSince(Date.now()); setOrder({ ...got, card: method === "card" });
    } catch (e) { setError(e instanceof Error ? e.message : "Não deu certo agora."); } finally { setBusy(false); }
  };

  if (stage === "buy") return (
    <main className="gf-form">
      <button className="gf-back" onClick={() => { setError(""); if (order) setOrder(null); else { setStage("form"); go(ASKS.length + 7); } }} type="button">Voltar</button>
      {order ? <div className="gf-card gf-pay"><h1>O presente de {draft.to}</h1>
        <DirectPayment light key={order.orderId} publicKey={order.publicKey} amount={order.amount} email={order.email} orderId={order.orderId} reportToken={own.current} autoPix={!order.card} initialPix={order.pix}
          onApproved={() => void check(true)} onCheck={() => check(true)} onPix={() => setSince(Date.now())} onFallback={() => void pay("redirect")} />
        {error ? <p className="gf-bad" role="alert">{error}</p> : null}
      </div> : <>
        <div className="gf-pair"><Owl color={draft.fromColor} mood="love" /><Owl color={draft.toColor} mood="happy" /></div>
        <h1>Agora é só entregar para {draft.to}</h1>
        <div className="gf-card gf-offer">
          <ul>
            <li>O presente inteiro, com {photos.length ? (photos.length === 1 ? "a foto de vocês" : `as ${photos.length} fotos de vocês`) : "tudo o que você escreveu"}</li>
            <li>Link para mandar no WhatsApp</li>
            <li>Cartão com QR Code para imprimir</li>
            <li>Dá para corrigir depois, se precisar</li>
          </ul>
          <p className="gf-price">{brl(price)}</p>
          <p>Pagamento único. O link fica no ar por <b>30 dias a partir do pagamento</b>. Depois, tudo é apagado.</p>
          <label>Seu e-mail<input autoComplete="email" inputMode="email" maxLength={180} onChange={(e) => setEmail(e.target.value)} type="email" value={email} /></label>
          {error ? <p className="gf-bad" role="alert">{error}</p> : null}
          <button className="gf-go" disabled={busy} onClick={() => void pay("pix")} type="button">{busy ? "Preparando…" : `Pagar ${brl(price)} com Pix`}</button>
          <small>Pix pelo Mercado Pago. O link aparece aqui assim que o pagamento confirma.</small>
          <button className="gf-txt" disabled={busy} onClick={() => void pay("card")} type="button">Prefiro cartão</button>
          {test ? <button className="gf-txt" disabled={busy} onClick={() => { setBusy(true); setError(""); if (!own.current) { own.current = newOwn(); store.set(OWN, own.current); } void call<State>({ action: "free", pass: pass.current, own: own.current, gift: { ...draft, photos } }).then(ready).catch((e: Error) => setError(e.message)).finally(() => setBusy(false)); }} type="button">Liberar sem pagar (teste)</button> : null}
        </div>
        <p><b>Garantia de 7 dias.</b> Não gostou, escreva para contato@meuastroia.com.br e devolvemos o valor.</p>
        <p className="gf-links"><a href="/termos" rel="noreferrer" target="_blank">Termos</a><a href="/privacidade" rel="noreferrer" target="_blank">Privacidade</a></p>
      </>}
    </main>
  );

  const n = draft.to || "essa pessoa", LAST = ASKS.length + 7;
  /** O servidor confere tudo antes da prévia, da compra ou da correção. */
  const send = async (where: "view" | "buy" | "save") => {
    if (busy) return; setBusy(true); setError("");
    try {
      const gift = { ...draft, photos };
      if (where === "save") { const state = await call<State>({ action: "save", pass: pass.current, own: own.current, gift }); saved.current = JSON.stringify(gift); ready(state); setNote("Mudanças salvas. O link é o mesmo."); }
      else { setView((await call<{ view: GiftView }>({ action: "preview", pass: pass.current, gift })).view); setStage(where); if (!test) trackGift(2); }
      window.scrollTo(0, 0);
    } catch (e) { setError(e instanceof Error ? e.message : "Não deu certo agora."); } finally { setBusy(false); }
  };
  const next = (ok: boolean, message: string) => (ok ? go(step + 1) : setError(message));
  const title = (text: string) => <h1 ref={head} tabIndex={-1}>{text}</h1>;
  const top = <><div className="gf-steps"><i style={{ width: `${(step / LAST) * 100}%` }} /></div>{step ? <button className="gf-back" onClick={() => go(step - 1)} type="button">Voltar</button> : null}</>;
  const foot = (onClick: () => void, label = "Continuar") => <><p className="gf-err" role="alert">{error}</p><button className="gf-go" disabled={busy} onClick={onClick} type="button">{busy ? "Um instante…" : label}</button></>;
  const colors = (who: string, value: Color, key: "fromColor" | "toColor") => <fieldset><legend>A coruja de {who}</legend><div className="gf-colors">{COLORS.map((c) => <button aria-label={COLOR_NAME[c]} aria-pressed={value === c} key={c} onClick={() => set({ [key]: c })} type="button"><Owl color={c} size={56} /></button>)}</div></fieldset>;

  let body: React.ReactNode;
  const asking = ASKS[step - 3];
  if (step === 0) body = <><div className="gf-pair"><Owl color="teal" mood="happy" size={120} /><Owl color="pink" mood="love" size={120} /></div>{title("Um presente que só você pode dar")}<p>Eu faço as perguntas e você responde do seu jeito. No fim, vira uma surpresa cheia de brincadeiras para abrir no celular.</p><p>Leva uns 5 minutos. Criar e ver a prévia é grátis. Para entregar, são <b>{brl(price)}</b>, uma vez só, e o link fica 30 dias no ar.</p>{foot(() => go(1), draft.from ? "Continuar o presente" : "Começar o presente")}<a className="gf-txt" href="/presente#exemplo" rel="noreferrer" target="_blank">Ver um exemplo pronto</a>{done.map((x) => <button className="gf-txt" key={x.own} onClick={() => { store.set(OWN, x.own); window.location.reload(); }} type="button">Abrir o presente que fiz para {x.to}</button>)}</>;
  else if (step === 1) body = <>{title("Quem dá e quem recebe?")}<label>Seu nome<input autoComplete="given-name" maxLength={18} onChange={(e) => set({ from: e.target.value })} value={draft.from} /></label><DateField from={1920} label="Seu nascimento" onChange={(fromBirth) => set({ fromBirth })} value={draft.fromBirth} /><label>Nome de quem vai receber<input autoComplete="off" maxLength={18} onChange={(e) => set({ to: e.target.value })} value={draft.to} /></label><DateField from={1920} label={`Nascimento de ${n}`} onChange={(toBirth) => set({ toBirth })} value={draft.toBirth} /><small>A data serve para a leitura dos signos. Só para maiores de 18 anos.</small>{foot(() => next(Boolean(draft.from.trim() && draft.to.trim() && full(draft.fromBirth) && full(draft.toBirth)), "Preencha os dois nomes e as duas datas."))}</>;
  else if (step === 2) body = <>{title("Quando vocês começaram?")}<DateField from={1950} label="O dia em que tudo começou" onChange={(since) => set({ since })} value={draft.since} /><small>Pode ser o primeiro beijo, o pedido de namoro ou o casamento.</small>{colors(draft.from || "quem dá", draft.fromColor, "fromColor")}{colors(n, draft.toColor, "toColor")}{foot(() => next(full(draft.since), "Escolha o dia, o mês e o ano."))}</>;
  else if (asking) body = <><small>Pergunta {step - 2} de {ASKS.length}</small>{title(asking.ask)}<p>{asking.tip}</p><textarea aria-label={asking.ask} maxLength={280} onChange={(e) => set({ answers: { ...draft.answers, [asking.id]: e.target.value } })} ref={area} rows={5} value={draft.answers[asking.id] ?? ""} />{draft.answers[asking.id] ? null : <div className="gf-starts"><span>Travou? Comece por aqui:</span>{asking.starts.map((s) => <button key={s} onClick={() => { set({ answers: { ...draft.answers, [asking.id]: s } }); setTimeout(() => { const el = area.current; el?.focus(); el?.setSelectionRange(s.length, s.length); }, 30); }} type="button">{s.trim()}…</button>)}</div>}{foot(() => { const text = (draft.answers[asking.id] ?? "").trim(); next(!asking.starts.some((s) => s.trim() === text) && !(step === ASKS.length + 2 && answered < 2), text && asking.starts.some((s) => s.trim() === text) ? "Falta terminar a frase." : "Responda pelo menos 2 perguntas. É o que deixa o presente único."); }, draft.answers[asking.id]?.trim() ? "Continuar" : "Pular esta")}</>;
  else if (step === ASKS.length + 3) body = <>{title(`3 palavras que são a cara de ${n}`)}<p>{draft.words.length} de 3 escolhidas</p><div className="gf-pick">{GIFT_WORDS.map((w, i) => <button aria-pressed={draft.words.includes(i)} key={w} onClick={() => set({ words: toggle(draft.words, i) })} type="button">{w}</button>)}</div>{foot(() => next(draft.words.length === 3, "Escolha 3 palavras."))}</>;
  else if (step === ASKS.length + 4) body = <>{title("Quem é mais?")}<p>Responda com sinceridade. Depois, {n} vai tentar adivinhar as suas respostas.</p>{WHO.map((q, i) => <fieldset key={q}><legend>{q}</legend><div className="gf-pick">{[draft.from || "Eu", n].map((name, k) => <button aria-pressed={draft.who?.[i] === k} key={k} onClick={() => set({ who: WHO.map((_, j) => (j === i ? k : draft.who?.[j] ?? -1)) })} type="button">{name}</button>)}</div></fieldset>)}{(() => { const count = (draft.who ?? []).filter((x) => x >= 0).length; return foot(() => next(count === 0 || count === WHO.length, "Responda as 5 ou deixe todas em branco."), count ? "Continuar" : "Pular esta parte"); })()}</>;
  else if (step === ASKS.length + 5) body = <>{title("Que vales você quer dar?")}<p>Escolha até 3. {n} vai poder cobrar.</p><div className="gf-pick gf-one">{VOUCHERS.map((w, i) => <button aria-pressed={draft.vouchers.includes(i)} key={w} onClick={() => set({ vouchers: toggle(draft.vouchers, i) })} type="button">{w}</button>)}</div>{foot(() => go(step + 1), draft.vouchers.length ? "Continuar" : "Seguir sem vales")}</>;
  else if (step === ASKS.length + 6) body = <>{title("Fotos de vocês")}<p>Até 4. Fotos do dia a dia costumam emocionar mais que as posadas.</p><div className="gf-thumbs">{photos.map((src, i) => <button aria-label={`Tirar a foto ${i + 1}`} key={i} onClick={() => setPhotos(photos.filter((_, k) => k !== i))} type="button"><img alt="" src={src} /><span>Tirar</span></button>)}{photos.length < 4 ? <label className="gf-add">Escolher fotos<input accept="image/*" multiple onChange={(e) => { const files = [...(e.target.files ?? [])].slice(0, 4 - photos.length); e.target.value = ""; setError(""); setBusy(true); void (async () => { for (const file of files) { try { const data = await shrink(file); setPhotos((old) => (old.length < 4 ? [...old, data] : old)); } catch (x) { setError((x as Error).message); } } setBusy(false); })(); }} type="file" /></label> : null}</div><small>Só quem tiver o link vê. Tudo é apagado 30 dias depois do pagamento, ou antes, se você quiser. Use fotos que vocês dois topam compartilhar.</small>{foot(() => go(step + 1), photos.length ? "Continuar" : "Seguir sem fotos")}</>;
  else body = <>{title("O recado final")}<p>É a última coisa que {n} vai abrir. Diga o que quer que fique.</p><textarea aria-label="O recado final" maxLength={900} onChange={(e) => set({ letter: e.target.value })} placeholder={`${n}, …`} rows={9} value={draft.letter} />{foot(() => void send(made ? "save" : "view"), made ? "Salvar as mudanças" : "Ver como ficou")}<button className="gf-alt" disabled={busy} onClick={() => void send(made ? "view" : "buy")} type="button">{made ? "Ver como ficou" : "Já está bom, quero entregar"}</button></>;
  return <main className="gf-form">{top}{body}</main>;
}
