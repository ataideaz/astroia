"use client";

import { useEffect, useRef, useState } from "react";
import { ASKS, COLORS, GIFT_WORDS, VOUCHERS, WHO, type Color, type GiftInput, type GiftView } from "./gift-data";
import Gift from "./gift-view";
import Owl from "./owl";

type Draft = Omit<GiftInput, "photos">;
const EMPTY: Draft = { from: "", to: "", fromBirth: "--", toBirth: "--", since: "--", fromColor: "teal", toColor: "pink", answers: {}, words: [], who: [], vouchers: [], letter: "" };
const PASS = "astroia-presente-passe", DRAFT = "astroia-presente-rascunho";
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
  const [stage, setStage] = useState<"load" | "closed" | "form" | "view" | "gift" | "ready">("load");
  const [step, setStep] = useState(0), [draft, setDraft] = useState<Draft>(EMPTY), [photos, setPhotos] = useState<string[]>([]);
  const [view, setView] = useState<GiftView | null>(null), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const [made, setMade] = useState<{ id: string; key: string; days: number } | null>(null), [note, setNote] = useState(""), [gone, setGone] = useState(false), [ask, setAsk] = useState(false);
  const pass = useRef(""), area = useRef<HTMLTextAreaElement>(null), head = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const boot = async () => {
      const hash = window.location.hash, id = /^#p=([a-f0-9]{32})$/.exec(hash)?.[1], sent = /^#teste=([a-f0-9]{64})$/.exec(hash)?.[1];
      setError("");
      try {
        if (id) { setView((await call<{ view: GiftView }>({ action: "open", id })).view); setStage("gift"); return; }
        if (hash === "#exemplo") { setView((await call<{ view: GiftView }>({ action: "example" })).view); setStage("gift"); return; }
        pass.current = sent ?? store.get(PASS) ?? "";
        if (sent) window.history.replaceState(null, "", window.location.pathname);
        if (!pass.current) throw new Error("Esta página ainda é um teste. Abra pelo link criado no painel.");
        await call({ action: "pass", pass: pass.current });
        store.set(PASS, pass.current);
        try { const saved = JSON.parse(store.get(DRAFT) ?? "null") as Draft | null; if (saved) setDraft({ ...EMPTY, ...saved }); } catch { /* rascunho antigo */ }
        setStage("form");
      } catch (e) { setError(e instanceof Error ? e.message : "Não deu certo agora."); setStage("closed"); }
    };
    void boot(); const again = () => void boot(); window.addEventListener("hashchange", again);
    return () => window.removeEventListener("hashchange", again);
  }, []);

  const set = (patch: Partial<Draft>) => setDraft((old) => { const next = { ...old, ...patch }; store.set(DRAFT, JSON.stringify(next)); return next; });
  const go = (n: number) => { setError(""); setStep(n); window.scrollTo(0, 0); setTimeout(() => head.current?.focus({ preventScroll: true }), 40); };
  const toggle = (list: number[], i: number) => (list.includes(i) ? list.filter((x) => x !== i) : list.length < 3 ? [...list, i] : list);
  const answered = ASKS.filter((a) => draft.answers[a.id]?.trim()).length;

  if (stage === "load") return <main className="gf-cover"><Owl color="teal" size={130} /><p role="status">Abrindo…</p></main>;
  if (stage === "closed") return <main className="gf-cover"><Owl color="teal" size={130} /><h1>Não consegui abrir</h1><p>{error}</p></main>;
  if ((stage === "gift" || stage === "view") && view) return <Gift onBack={stage === "view" ? () => { setStage(made ? "ready" : "form"); window.scrollTo(0, 0); } : undefined} view={view} />;

  if (stage === "ready" && made) {
    const link = `${window.location.origin}/presente#p=${made.id}`, text = `${draft.to}, fiz uma coisa para você. Abre com calma: ${link}`;
    return (
      <main className="gf-form"><div className="gf-pair"><Owl color={draft.fromColor} mood="love" /><Owl color={draft.toColor} mood="happy" /></div>
        <h1>{gone ? "Presente apagado" : "O presente está pronto"}</h1>
        {gone ? <p>O link parou de funcionar e as fotos foram apagadas.</p> : <>
          <p>Mande quando {draft.to} estiver com tempo para abrir. O link vale por {made.days} dias.</p>
          <a className="gf-go" href={`https://wa.me/?text=${encodeURIComponent(text)}`} rel="noreferrer" target="_blank">Mandar no WhatsApp</a>
          <button className="gf-alt" onClick={() => void navigator.clipboard.writeText(link).then(() => setNote("Link copiado.")).catch(() => setNote(link))} type="button">Copiar o link</button>
          <a className="gf-alt" href={link} rel="noreferrer" target="_blank">Ver como {draft.to} vai ver</a>
          <p className="gf-note" role="status">{note}</p>
          <p className="gf-test">Teste: na versão à venda, o pagamento entra antes desta tela.</p>
          {ask ? <div className="gf-card"><p>Apagar o presente e as fotos? Não dá para desfazer.</p><button className="gf-alt" onClick={() => void call({ action: "remove", id: made.id, key: made.key }).then(() => setGone(true)).catch((e: Error) => { setNote(e.message); setAsk(false); })} type="button">Sim, apagar</button><button className="gf-txt" onClick={() => setAsk(false)} type="button">Não apagar</button></div> : <button className="gf-txt" onClick={() => setAsk(true)} type="button">Apagar este presente</button>}
        </>}
        <button className="gf-txt" onClick={() => { store.del(DRAFT); setDraft(EMPTY); setPhotos([]); setMade(null); setGone(false); setAsk(false); setNote(""); setStage("form"); go(0); }} type="button">Fazer outro presente</button>
      </main>
    );
  }

  const n = draft.to || "essa pessoa", LAST = ASKS.length + 7;
  const send = async (action: "preview" | "create") => {
    if (busy) return; setBusy(true); setError("");
    try {
      const gift = { ...draft, photos };
      if (action === "preview") { setView((await call<{ view: GiftView }>({ action, pass: pass.current, gift })).view); setStage("view"); }
      else { setMade(await call({ action, pass: pass.current, gift })); setStage("ready"); }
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
  if (step === 0) body = <><div className="gf-pair"><Owl color="teal" mood="happy" size={120} /><Owl color="pink" mood="love" size={120} /></div>{title("Um presente que só você pode dar")}<p>Eu faço as perguntas e você responde do seu jeito. No fim, vira uma surpresa para abrir, raspar e guardar.</p><p>Leva uns 5 minutos.</p>{foot(() => go(1), "Começar o presente")}<a className="gf-txt" href="/presente#exemplo" rel="noreferrer" target="_blank">Ver um exemplo pronto</a></>;
  else if (step === 1) body = <>{title("Quem dá e quem recebe?")}<label>Seu nome<input autoComplete="given-name" maxLength={18} onChange={(e) => set({ from: e.target.value })} value={draft.from} /></label><DateField from={1920} label="Seu nascimento" onChange={(fromBirth) => set({ fromBirth })} value={draft.fromBirth} /><label>Nome de quem vai receber<input autoComplete="off" maxLength={18} onChange={(e) => set({ to: e.target.value })} value={draft.to} /></label><DateField from={1920} label={`Nascimento de ${n}`} onChange={(toBirth) => set({ toBirth })} value={draft.toBirth} /><small>A data serve para a leitura dos signos. Só para maiores de 18 anos.</small>{foot(() => next(Boolean(draft.from.trim() && draft.to.trim() && full(draft.fromBirth) && full(draft.toBirth)), "Preencha os dois nomes e as duas datas."))}</>;
  else if (step === 2) body = <>{title("Quando vocês começaram?")}<DateField from={1950} label="O dia em que tudo começou" onChange={(since) => set({ since })} value={draft.since} /><small>Pode ser o primeiro beijo, o pedido de namoro ou o casamento.</small>{colors(draft.from || "quem dá", draft.fromColor, "fromColor")}{colors(n, draft.toColor, "toColor")}{foot(() => next(full(draft.since), "Escolha o dia, o mês e o ano."))}</>;
  else if (asking) body = <><small>Pergunta {step - 2} de {ASKS.length}</small>{title(asking.ask)}<p>{asking.tip}</p><textarea aria-label={asking.ask} maxLength={280} onChange={(e) => set({ answers: { ...draft.answers, [asking.id]: e.target.value } })} ref={area} rows={5} value={draft.answers[asking.id] ?? ""} />{draft.answers[asking.id] ? null : <div className="gf-starts"><span>Travou? Comece por aqui:</span>{asking.starts.map((s) => <button key={s} onClick={() => { set({ answers: { ...draft.answers, [asking.id]: s } }); setTimeout(() => { const el = area.current; el?.focus(); el?.setSelectionRange(s.length, s.length); }, 30); }} type="button">{s.trim()}…</button>)}</div>}{foot(() => { const text = (draft.answers[asking.id] ?? "").trim(); next(!asking.starts.some((s) => s.trim() === text) && !(step === ASKS.length + 2 && answered < 2), text && asking.starts.some((s) => s.trim() === text) ? "Falta terminar a frase." : "Responda pelo menos 2 perguntas. É o que deixa o presente único."); }, draft.answers[asking.id]?.trim() ? "Continuar" : "Pular esta")}</>;
  else if (step === ASKS.length + 3) body = <>{title(`3 palavras que são a cara de ${n}`)}<p>{draft.words.length} de 3 escolhidas</p><div className="gf-pick">{GIFT_WORDS.map((w, i) => <button aria-pressed={draft.words.includes(i)} key={w} onClick={() => set({ words: toggle(draft.words, i) })} type="button">{w}</button>)}</div>{foot(() => next(draft.words.length === 3, "Escolha 3 palavras."))}</>;
  else if (step === ASKS.length + 4) body = <>{title("Quem é mais?")}<p>Responda com sinceridade. Depois, {n} vai tentar adivinhar as suas respostas.</p>{WHO.map((q, i) => <fieldset key={q}><legend>{q}</legend><div className="gf-pick">{[draft.from || "Eu", n].map((name, k) => <button aria-pressed={draft.who?.[i] === k} key={k} onClick={() => set({ who: WHO.map((_, j) => (j === i ? k : draft.who?.[j] ?? -1)) })} type="button">{name}</button>)}</div></fieldset>)}{(() => { const count = (draft.who ?? []).filter((x) => x >= 0).length; return foot(() => next(count === 0 || count === WHO.length, "Responda as 5 ou deixe todas em branco."), count ? "Continuar" : "Pular esta parte"); })()}</>;
  else if (step === ASKS.length + 5) body = <>{title("Que vales você quer dar?")}<p>Escolha até 3. {n} vai poder cobrar.</p><div className="gf-pick gf-one">{VOUCHERS.map((w, i) => <button aria-pressed={draft.vouchers.includes(i)} key={w} onClick={() => set({ vouchers: toggle(draft.vouchers, i) })} type="button">{w}</button>)}</div>{foot(() => go(step + 1), draft.vouchers.length ? "Continuar" : "Seguir sem vales")}</>;
  else if (step === ASKS.length + 6) body = <>{title("Fotos de vocês")}<p>Até 4. Fotos do dia a dia costumam emocionar mais que as posadas.</p><div className="gf-thumbs">{photos.map((src, i) => <button aria-label={`Tirar a foto ${i + 1}`} key={i} onClick={() => setPhotos(photos.filter((_, k) => k !== i))} type="button"><img alt="" src={src} /><span>Tirar</span></button>)}{photos.length < 4 ? <label className="gf-add">Escolher fotos<input accept="image/*" multiple onChange={(e) => { const files = [...(e.target.files ?? [])].slice(0, 4 - photos.length); e.target.value = ""; setError(""); setBusy(true); void (async () => { for (const file of files) { try { const data = await shrink(file); setPhotos((old) => (old.length < 4 ? [...old, data] : old)); } catch (x) { setError((x as Error).message); } } setBusy(false); })(); }} type="file" /></label> : null}</div><small>Só quem tiver o link vê. Tudo é apagado em 30 dias, ou antes, se você pedir. Use fotos que vocês dois topam compartilhar.</small>{foot(() => go(step + 1), photos.length ? "Continuar" : "Seguir sem fotos")}</>;
  else body = <>{title("O recado final")}<p>É a última coisa que {n} vai abrir. Diga o que quer que fique.</p><textarea aria-label="O recado final" maxLength={900} onChange={(e) => set({ letter: e.target.value })} placeholder={`${n}, …`} rows={9} value={draft.letter} />{foot(() => void send("preview"), "Ver como ficou")}<button className="gf-alt" disabled={busy} onClick={() => void send("create")} type="button">Está pronto, criar o link</button></>;
  return <main className="gf-form">{top}{body}</main>;
}
