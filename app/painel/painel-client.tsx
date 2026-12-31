"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import LunaView, { type LunaData } from "./luna-view";
import OldView, { type OldData } from "./old-view";
import PresenteView, { type GiftData } from "./presente-view";
import TestPass from "./test-pass";
import { PAY, RECIPIENT, STATUS, TestButton, downloadCsv, items, money, when, type People } from "./parts";

const KEY = "astroia-painel-key";
type Phase = "luna" | "presente" | "antigo";
type Tab = "resumo" | "vendas" | "mapas" | "emails" | "testes";
type Only = "todos" | "convidar" | "luna";

/** Até onde a pessoa foi no funil (aba Mapas grátis e planilha). */
function stepLabel(m: { bought: string; checkout: boolean; pay?: { step: string } | null; opened?: boolean; viewed?: boolean; exited?: boolean }) {
  if (m.bought) return `comprou: ${items(m.bought)}`;
  if (m.checkout) return m.pay ? `clicou em pagar: ${PAY[m.pay.step]}` : "clicou em pagar";
  if (m.exited) return "viu a oferta de saída";
  if (m.opened) return "abriu a compra";
  if (m.viewed) return "viu a oferta";
  return "só o grátis";
}

function PeopleView({ people, phase, tab, only, setOnly, search, setSearch, onMarkTest }: { people: People | null; phase: Phase; tab: Tab; only: Only; setOnly: (v: Only) => void; search: string; setSearch: (v: string) => void; onMarkTest: (kind: "order" | "map" | "email", id: string) => Promise<void> }) {
  if (!people) return <p className="pn-empty">Carregando…</p>;
  const q = search.trim().toLowerCase();
  const match = (...values: Array<string | null | undefined>) => !q || values.some((v) => v?.toLowerCase().includes(q));

  const luna = phase === "luna";
  if (tab === "vendas") {
    const rows = people.sales.filter((s) => match(s.email, s.name, s.order, s.source, s.campaign, s.ad));
    return (
      <>
        <div className="pn-tools">
          <input onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por e-mail, nome ou pedido (ast_…)" value={search} />
          <button className="pn-link" onClick={() => downloadCsv(luna ? "luna-vendas.csv" : "astroia-antigo-vendas.csv", [["Data", "E-mail", "Nome no mapa", "Compra", "Valor", "Situação", "Origem", "Campanha", "Anúncio", "Pedido"], ...rows.map((s) => [when(s.at), s.email || "", s.name || "", items(s.items), s.value.toFixed(2).replace(".", ","), STATUS[s.status] || s.status, s.source, s.campaign || "", s.ad || "", s.order])])} type="button">⬇ Baixar planilha</button>
        </div>
        {rows.length ? (
          <div className="pn-table-wrap"><table className="pn-table">
            <thead><tr><th>Quando</th><th>E-mail</th><th>Nome no mapa</th><th>Compra</th><th>Valor</th><th>Situação</th><th>Origem</th><th>Campanha</th><th>Anúncio</th><th>Pedido</th><th></th></tr></thead>
            <tbody>{rows.map((s) => (
              <tr key={s.order}>
                <td>{when(s.at)}</td><td>{s.email || "—"}</td><td>{s.name || "—"}</td><td>{items(s.items)}</td><td>{money(s.value)}</td>
                <td><span className={`pn-badge ${s.status === "approved" ? "ok" : "bad"}`}>{STATUS[s.status] || s.status}</span></td>
                <td>{s.source}</td><td>{s.campaign || "—"}</td><td>{s.ad || "—"}</td><td><small>{s.order}</small></td><td><TestButton onConfirm={() => onMarkTest("order", s.order)} /></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p className="pn-empty">Nenhuma venda encontrada.</p>}
      </>
    );
  }

  if (tab === "mapas") {
    const rows = people.maps.filter((m) => match(m.email, m.name, m.source, m.campaign, m.ad, m.box));
    const bought = rows.filter((m) => m.bought).length;
    return (
      <>
        <p className="pn-note">{rows.length} {luna ? "pessoas" : "mapas"} · {rows.filter((m) => m.viewed || m.opened || m.checkout || m.bought).length} viram a oferta · {rows.filter((m) => m.opened || m.checkout || m.bought).length} abriram a compra · {rows.filter((m) => m.checkout || m.bought).length} clicaram em pagar · {bought} compraram ({rows.length ? Math.round((bought / rows.length) * 100) : 0}%). {luna ? "" : "“Viu/abriu” conta a partir de 25/10/2026, 20h."}</p>
        {rows.some((m) => m.checkout && !m.bought && m.pay) ? <p className="pn-note"><b>Clicaram em pagar e não compraram:</b> {Object.entries(PAY).map(([id, label]) => [label, rows.filter((m) => !m.bought && m.checkout && m.pay?.step === id).length] as const).filter(([, n]) => n).map(([label, n]) => `${label}: ${n}`).join(" · ")}</p> : null}
        <div className="pn-tools">
          <input onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por e-mail, nome, origem ou campanha" value={search} />
          <button className="pn-link" onClick={() => downloadCsv(luna ? "luna-pessoas.csv" : "astroia-antigo-mapas.csv", [["Data", "Nome", luna ? "Tema grátis" : "Para quem", "E-mail", "Aceita e-mails", "Origem", "Campanha", "Anúncio", "Até onde foi", luna ? "Fez o mapa antigo" : "Fez a Luna"], ...rows.map((m) => [when(m.at), m.name || "", luna ? m.box || "" : RECIPIENT[m.recipient] || m.recipient, m.email || "", m.consent ? "sim" : "não", m.source, m.campaign || "", m.ad || "", stepLabel(m), m.otherPhase ? "sim" : "não"])])} type="button">⬇ Baixar planilha</button>
        </div>
        {rows.length ? (
          <div className="pn-table-wrap"><table className="pn-table">
            <thead><tr><th>Quando</th><th>Nome</th><th>{luna ? "Tema grátis" : "Para quem"}</th><th>E-mail</th><th>Aceita e-mails</th><th>Origem</th><th>Campanha</th><th>Anúncio</th><th>Até onde foi</th><th></th></tr></thead>
            <tbody>{rows.map((m, i) => (
              <tr key={m.id || i}>
                <td>{when(m.at)}</td><td>{m.name || "—"}{m.otherPhase ? <><br /><small>{luna ? "já fez o mapa antigo" : "já fez a Luna"}</small></> : null}</td><td>{luna ? m.box || "—" : RECIPIENT[m.recipient] || m.recipient}</td><td>{m.email || "—"}</td>
                <td>{m.consent ? "✓" : "—"}</td><td>{m.source}</td><td>{m.campaign || "—"}</td><td>{m.ad || "—"}</td>
                <td>{m.bought ? <span className="pn-badge ok">Comprou: {items(m.bought)}</span> : m.checkout ? <><span className="pn-badge warn">Clicou em pagar</span>{m.pay ? <><br /><span className={`pn-badge ${/refused|error/.test(m.pay.step) ? "bad" : "warn"}`} style={{ marginTop: 5 }}>{PAY[m.pay.step]}</span><br /><small>{when(m.pay.at)} · {items(m.pay.items)}</small></> : null}</> : m.exited ? <span className="pn-badge warn">Viu a oferta de saída</span> : m.opened ? <span className="pn-badge warn">Abriu a compra</span> : m.viewed ? <span className="pn-badge">Viu a oferta</span> : luna ? "Só o jogo" : "Só o mapa"}</td>
                <td><TestButton onConfirm={() => onMarkTest("map", m.id)} /></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p className="pn-empty">{luna ? "Ninguém neste período." : "Nenhum mapa guardado."}</p>}
      </>
    );
  }

  const kinds: Array<[Only, string, (l: People["leads"][number]) => boolean]> = [
    ["todos", "Todos no período", (l) => l.recent],
    ["convidar", "Só o mapa antigo, desde o início", (l) => l.old && !l.luna],
    ["luna", "Fizeram a Luna no período", (l) => l.luna && l.recent],
  ];
  const rows = people.leads.filter((l) => match(l.email) && kinds.find(([id]) => id === only)![2](l));
  return (
    <>
      <p className="pn-note">Só aparece aqui quem marcou que aceita receber e-mails do AstroIA e não cancelou, dos dois momentos do site. Use para promoções e sempre ofereça o link de cancelar (é a lei).</p>
      <div className="pn-periods">
        {kinds.map(([id, label, test]) => <button aria-pressed={only === id} className={only === id ? "on" : ""} key={id} onClick={() => setOnly(id)} type="button">{label} ({people.leads.filter(test).length})</button>)}
      </div>
      <div className="pn-tools">
        <input aria-label="Buscar e-mail" onChange={(e) => setSearch(e.target.value)} placeholder="Buscar e-mail" value={search} />
        <button className="pn-link" onClick={() => downloadCsv(`astroia-emails-${only}.csv`, [["E-mail", "Última vez no site", "Aceitou em", "Fez o mapa antigo", "Fez a Luna"], ...rows.map((l) => [l.email, when(l.last), when(l.at), l.old ? "sim" : "não", l.luna ? "sim" : "não"])])} type="button">⬇ Baixar esta lista ({rows.length})</button>
      </div>
      {rows.length ? (
        <div className="pn-table-wrap"><table className="pn-table">
          <thead><tr><th>E-mail</th><th>Fez</th><th>Última vez no site</th><th>Aceitou receber em</th><th></th></tr></thead>
          <tbody>{rows.map((l) => <tr key={l.email}><td>{l.email}</td><td>{[l.old ? "Mapa antigo" : "", l.luna ? "Luna" : ""].filter(Boolean).join(" + ") || "—"}</td><td>{when(l.last)}</td><td>{when(l.at)}</td><td><TestButton onConfirm={() => onMarkTest("email", l.email)} /></td></tr>)}</tbody>
        </table></div>
      ) : <p className="pn-empty">Ninguém nesta lista.</p>}
    </>
  );
}

export default function PainelClient() {
  const [key, setKey] = useState("");
  const [days, setDays] = useState(7);
  const [data, setData] = useState<LunaData | null>(null);
  const [old, setOld] = useState<OldData | null>(null);
  const [gift, setGift] = useState<GiftData | null>(null);
  const [phase, setPhase] = useState<Phase>("luna");
  const [only, setOnly] = useState<Only>("todos");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("resumo");
  const [people, setPeople] = useState<People | null>(null);
  const [search, setSearch] = useState("");

  const load = useCallback(async (secret: string, period: number, view: Phase) => {
    setLoading(true); setError("");
    try {
      const response = await fetch(view === "presente" ? `/api/painel/presente?dias=${period}` : `/api/painel?dias=${period}${view === "antigo" ? "&fase=antiga" : ""}`, { headers: { "x-admin-key": secret }, cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Não foi possível carregar.");
      if (view === "presente") { setGift(payload as GiftData); return; }
      if (view === "antigo") setOld(payload as OldData); else setData(payload as LunaData);
      try { window.localStorage.setItem(KEY, secret); } catch { /* sem armazenamento */ }
      const peopleResponse = await fetch(`/api/painel/pessoas?dias=${period}${view === "antigo" ? "&fase=antiga" : ""}`, { headers: { "x-admin-key": secret }, cache: "no-store" });
      if (peopleResponse.ok) setPeople(await peopleResponse.json() as People);
    } catch (e) {
      if (view === "luna") setData(null);
      setError(e instanceof Error ? e.message : "Erro ao carregar.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    let saved = "";
    try { saved = window.localStorage.getItem(KEY) || ""; } catch { /* ignora */ }
    if (saved) { setKey(saved); void load(saved, 7, "luna"); }
  }, [load]);

  async function markTest(kind: "order" | "map" | "email", id: string) {
    try {
      const response = await fetch("/api/painel/teste", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-key": key }, body: JSON.stringify({ kind, id, test: true }) });
      if (!response.ok) throw new Error((await response.json()).error || "Não foi possível marcar.");
      await load(key, days, phase);
    } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível marcar."); }
  }

  async function resetFunnel() {
    try {
      const response = await fetch("/api/painel/zerar", { method: "POST", headers: { "x-admin-key": key } });
      if (!response.ok) throw new Error((await response.json()).error || "Não foi possível zerar.");
      await load(key, days, phase);
    } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível zerar."); }
  }

  function submit(event: FormEvent) { event.preventDefault(); if (key) void load(key, days, phase); }
  function period(value: number) { setDays(value); if (key) void load(key, value, phase); }
  function logout() { try { window.localStorage.removeItem(KEY); } catch { /* ignora */ } setKey(""); setData(null); setOld(null); setGift(null); setPeople(null); setPhase("luna"); }
  function change(view: Phase) { if (view === phase) return; setPhase(view); setTab("resumo"); setSearch(""); setPeople(null); void load(key, days, view); }

  const count = (n?: number) => (n === undefined ? "" : ` (${n})`);
  const tabs: Array<[Tab, string]> = phase === "luna"
    ? [["resumo", "Resumo"], ["vendas", `Vendas${count(people?.sales.length)}`], ["mapas", `Pessoas${count(people?.maps.length)}`], ["emails", `E-mails${count(people?.leads.filter((l) => l.recent).length)}`], ["testes", "Testes"]]
    : [["resumo", "Resumo"], ["vendas", `Vendas${count(people?.sales.length)}`], ["mapas", `Mapas grátis${count(people?.maps.length)}`]];
  return (
    <main className="pn-page">
      <header className="pn-head">
        <a className="brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>AstroIA</span></a>
        <h1>Painel de vendas</h1>
        {data ? <button className="pn-link" onClick={logout} type="button">Sair</button> : null}
      </header>

      {!data ? (
        <form className="pn-login" onSubmit={submit}>
          <label htmlFor="pn-key">Chave do painel</label>
          <input id="pn-key" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="current-password" />
          <button className="primary-button" disabled={loading || !key} type="submit">{loading ? "Carregando…" : "Entrar"}</button>
          {error ? <p className="pn-error">{error}</p> : null}
        </form>
      ) : (
        <>
          <div className="pn-phases">
            <button aria-pressed={phase === "luna"} className={phase === "luna" ? "on" : ""} onClick={() => change("luna")} type="button"><b>Luna 2027</b><small>desde 29/12/2026</small></button>
            <button aria-pressed={phase === "presente"} className={phase === "presente" ? "on" : ""} onClick={() => change("presente")} type="button"><b>Presente de casal</b><small>meuastroia.com.br/presente</small></button>
            <button aria-pressed={phase === "antigo"} className={phase === "antigo" ? "on" : ""} onClick={() => change("antigo")} type="button"><b>AstroIA antigo</b><small>arquivo dos mapas astrais</small></button>
          </div>

          {phase !== "antigo" ? (
            <div className="pn-periods">
              {[1, 7, 30, 90].map((d) => (
                <button aria-pressed={days === d} className={days === d ? "on" : ""} key={d} onClick={() => period(d)} type="button">{d === 1 ? "Hoje" : `${d} dias`}</button>
              ))}
              <button className="pn-link" onClick={() => void load(key, days, phase)} type="button">{loading ? "Atualizando…" : "↻ Atualizar"}</button>
            </div>
          ) : <p className="pn-note">Tudo o que foi feito antes da Luna fica guardado aqui, inteiro. Nada foi apagado, e os links dos mapas antigos continuam abrindo.</p>}

          {phase === "presente" ? (gift ? <PresenteView adminKey={key} data={gift} onMarkTest={(id) => markTest("order", id)} /> : <p className="pn-empty">Carregando…</p>) : <>
          <div className="pn-tabs" role="tablist">
            {tabs.map(([id, label]) => (
              <button aria-selected={tab === id} className={tab === id ? "on" : ""} key={id} onClick={() => { setTab(id); setSearch(""); }} role="tab" type="button">{label}</button>
            ))}
          </div>

          {tab === "testes" ? (
            <>
              <TestPass adminKey={key} />
              <div className="pn-reset">
                <span>Testou no site normal? Zere a tabela <b>Tela por tela</b> da Luna. Visitas, pessoas, vendas e tudo do AstroIA antigo não mudam. Para tirar um cadastro seu das contas, use <b>Marcar como teste</b> em Pessoas.</span>
                <TestButton label="Zerar as telas" confirmLabel="Sim, zerar" onConfirm={resetFunnel} />
              </div>
            </>
          ) : tab !== "resumo" ? (
            <PeopleView only={only} onMarkTest={markTest} people={people} phase={phase} search={search} setOnly={setOnly} setSearch={setSearch} tab={tab} />
          ) : phase === "luna" ? <LunaView data={data} onInvite={() => { setOnly("convidar"); setSearch(""); setTab("emails"); }} />
            : old ? <OldView data={old} /> : <p className="pn-empty">Carregando…</p>}
          </>}
          {error ? <p className="pn-error">{error}</p> : null}
        </>
      )}
    </main>
  );
}
