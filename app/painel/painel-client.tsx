"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Bucket = { visits: number; offerViews?: number; offerOpens?: number; exitViews?: number; maps: number; checkouts: number; pix?: number; sales: number; revenue: number };
type Data = {
  days: number;
  totals: Bucket;
  luna?: Array<{ label: string; total: number }>;
  refunds: { count: number; value: number };
  byDay: Array<Bucket & { day: string }>;
  bySource: Array<Bucket & { source: string }>;
  byCampaign: Array<Bucket & { campaign: string; source: string }>;
  byAd?: Array<Bucket & { ad: string; campaign: string }>;
  byAge?: PeopleRow[];
  byRecipient?: PeopleRow[];
  byRegionNow?: PeopleRow[];
  byStateNow?: PeopleRow[];
  byRegionBorn?: PeopleRow[];
  products: Array<{ items: string; orders: number; revenue: number }>;
  recent: Array<{ at: number; items: string; value: number; source: string; campaign: string | null }>;
  meta: { pixel: boolean; capi: boolean };
};

const KEY = "astroia-painel-key";
type People = {
  sales: Array<{ at: number; email: string | null; name: string | null; items: string; value: number; status: string; order: string; source: string; campaign?: string | null; ad?: string | null }>;
  maps: Array<{ id: string; at: number; name: string | null; email: string | null; consent: boolean; recipient: string; source: string; campaign?: string | null; ad?: string | null; bought: string; checkout: boolean; viewed?: boolean; opened?: boolean; exited?: boolean }>;
  leads: Array<{ email: string; at: number }>;
  leadsTotal?: number;
};
type Tab = "resumo" | "vendas" | "mapas" | "emails";
const when = (t: number) => new Date(t).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
const STATUS: Record<string, string> = { approved: "Pago", refunded: "Reembolsado", charged_back: "Contestado" };
const RECIPIENT: Record<string, string> = { self: "Para si", child: "Filho(a)", partner: "Par", friend: "Amigo(a)", family: "Família", other: "Outra pessoa" };

function downloadCsv(name: string, rows: Array<Array<string | number>>) {
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob); link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
const LABEL: Record<string, string> = { map: "Mapa completo", compat: "Compatibilidade", name: "Numerologia do Nome", luna: "Seu 2027 (Luna)", duo: "Nós dois (Luna)" };
const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%` : "—");
const items = (mode: string) => mode.split("+").map((i) => LABEL[i] || i).join(" + ");

/** Até onde a pessoa foi no funil (aba Mapas grátis e planilha). */
function stepLabel(m: { bought: string; checkout: boolean; opened?: boolean; viewed?: boolean; exited?: boolean }) {
  if (m.bought) return `comprou: ${items(m.bought)}`;
  if (m.checkout) return "clicou em pagar";
  if (m.exited) return "viu a oferta de saída";
  if (m.opened) return "abriu a compra";
  if (m.viewed) return "viu a oferta";
  return "só o mapa";
}

type PeopleRow = { label: string; maps: number; checkouts: number; sales: number };

/** Quem faz o mapa (idade / para quem): mapas, quem chegou a pagar e quem comprou. */
function PeopleTable({ rows, first }: { rows?: PeopleRow[]; first: string }) {
  if (!rows?.length) return <p className="pn-empty">Ainda sem dados neste período.</p>;
  const total = rows.reduce((sum, r) => sum + r.maps, 0);
  const top = Math.max(...rows.map((r) => r.maps));
  return (
    <div className="pn-table-wrap">
      <table className="pn-table">
        <thead><tr><th>{first}</th><th>Mapas grátis</th><th>% dos mapas</th><th>Clicaram em pagar</th><th>Compraram</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <td>{r.maps === top ? <b>{r.label} ★</b> : r.label}</td>
              <td>{r.maps}</td>
              <td>{pct(r.maps, total)}</td>
              <td>{r.checkouts} <small>{pct(r.checkouts, r.maps)}</small></td>
              <td>{r.sales} <small>{pct(r.sales, r.maps)}</small></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FunnelTable({ rows, first }: { rows: Array<Bucket & { label: string; hint?: string }>; first: string }) {
  if (!rows.length) return <p className="pn-empty">Ainda sem dados neste período.</p>;
  return (
    <div className="pn-table-wrap">
      <table className="pn-table">
        <thead>
          <tr><th>{first}</th><th>Visitas</th><th>Mapas grátis</th><th>Viram a oferta</th><th>Abriram a compra</th><th>Clicaram em pagar</th><th>Vendas</th><th>Faturamento</th><th>Visita → venda</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label + (r.hint || "")}>
              <td>{r.label}{r.hint ? <small> · {r.hint}</small> : null}</td>
              <td>{r.visits}</td>
              <td>{r.maps} <small>{pct(r.maps, r.visits)}</small></td>
              <td>{r.offerViews ?? 0} <small>{pct(r.offerViews ?? 0, r.maps)} dos mapas</small></td>
              <td>{r.offerOpens ?? 0} <small>{pct(r.offerOpens ?? 0, r.offerViews ?? 0)}</small></td>
              <td>{r.checkouts} <small>{pct(r.checkouts, r.offerOpens ?? 0)}</small></td>
              <td>{r.sales} <small>{pct(r.sales, r.maps)} dos mapas</small></td>
              <td>{money(r.revenue)}</td>
              <td>{pct(r.sales, r.visits)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TestButton({ onConfirm, label = "Marcar como teste", confirmLabel = "Sim, é teste" }: { onConfirm: () => Promise<void>; label?: string; confirmLabel?: string }) {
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

function PeopleView({ people, tab, search, setSearch, onMarkTest, onDownloadAllEmails }: { people: People | null; tab: Tab; search: string; setSearch: (v: string) => void; onMarkTest: (kind: "order" | "map" | "email", id: string) => Promise<void>; onDownloadAllEmails: () => Promise<void> }) {
  if (!people) return <p className="pn-empty">Carregando…</p>;
  const q = search.trim().toLowerCase();
  const match = (...values: Array<string | null | undefined>) => !q || values.some((v) => v?.toLowerCase().includes(q));

  if (tab === "vendas") {
    const rows = people.sales.filter((s) => match(s.email, s.name, s.order, s.source, s.campaign, s.ad));
    return (
      <>
        <div className="pn-tools">
          <input onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por e-mail, nome ou pedido (ast_…)" value={search} />
          <button className="pn-link" onClick={() => downloadCsv("astroia-vendas.csv", [["Data", "E-mail", "Nome no mapa", "Compra", "Valor", "Situação", "Origem", "Campanha", "Anúncio", "Pedido"], ...rows.map((s) => [when(s.at), s.email || "", s.name || "", items(s.items), s.value.toFixed(2).replace(".", ","), STATUS[s.status] || s.status, s.source, s.campaign || "", s.ad || "", s.order])])} type="button">⬇ Baixar planilha</button>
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
    const rows = people.maps.filter((m) => match(m.email, m.name, m.source, m.campaign, m.ad));
    const bought = rows.filter((m) => m.bought).length;
    return (
      <>
        <p className="pn-note">{rows.length} mapas · {rows.filter((m) => m.viewed || m.opened || m.checkout || m.bought).length} viram a oferta · {rows.filter((m) => m.opened || m.checkout || m.bought).length} abriram a compra · {rows.filter((m) => m.checkout || m.bought).length} clicaram em pagar · {bought} compraram ({rows.length ? Math.round((bought / rows.length) * 100) : 0}%). “Viu/abriu” conta a partir de 25/10/2026, 20h.</p>
        <div className="pn-tools">
          <input onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por e-mail, nome, origem ou campanha" value={search} />
          <button className="pn-link" onClick={() => downloadCsv("astroia-mapas-gratis.csv", [["Data", "Nome no mapa", "Para quem", "E-mail", "Aceita e-mails", "Origem", "Campanha", "Anúncio", "Até onde foi"], ...rows.map((m) => [when(m.at), m.name || "", RECIPIENT[m.recipient] || m.recipient, m.email || "", m.consent ? "sim" : "não", m.source, m.campaign || "", m.ad || "", stepLabel(m)])])} type="button">⬇ Baixar planilha</button>
        </div>
        {rows.length ? (
          <div className="pn-table-wrap"><table className="pn-table">
            <thead><tr><th>Quando</th><th>Nome no mapa</th><th>Para quem</th><th>E-mail</th><th>Aceita e-mails</th><th>Origem</th><th>Campanha</th><th>Anúncio</th><th>Até onde foi</th><th></th></tr></thead>
            <tbody>{rows.map((m, i) => (
              <tr key={m.id || i}>
                <td>{when(m.at)}</td><td>{m.name || "—"}</td><td>{RECIPIENT[m.recipient] || m.recipient}</td><td>{m.email || "—"}</td>
                <td>{m.consent ? "✓" : "—"}</td><td>{m.source}</td><td>{m.campaign || "—"}</td><td>{m.ad || "—"}</td>
                <td>{m.bought ? <span className="pn-badge ok">Comprou: {items(m.bought)}</span> : m.checkout ? <span className="pn-badge warn">Clicou em pagar</span> : m.exited ? <span className="pn-badge warn">Viu a oferta de saída</span> : m.opened ? <span className="pn-badge warn">Abriu a compra</span> : m.viewed ? <span className="pn-badge">Viu a oferta</span> : "Só o mapa"}</td>
                <td><TestButton onConfirm={() => onMarkTest("map", m.id)} /></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p className="pn-empty">Nenhum mapa grátis neste período.</p>}
      </>
    );
  }

  const rows = people.leads.filter((l) => match(l.email));
  return (
    <>
      <p className="pn-note"><b>{rows.length}</b> novos neste período · <b>{people.leadsTotal ?? rows.length}</b> na lista completa. Só aparece aqui quem marcou que aceita receber e-mails do AstroIA e não cancelou. Use esta lista para promoções; sempre ofereça o link de cancelar (é a lei).</p>
      <div className="pn-tools">
        <input onChange={(e) => setSearch(e.target.value)} placeholder="Buscar e-mail" value={search} />
        <button className="pn-link" onClick={() => downloadCsv("astroia-emails-periodo.csv", [["E-mail", "Aceitou em"], ...rows.map((l) => [l.email, when(l.at)])])} type="button">⬇ Baixar deste período</button>
        <button className="pn-link" onClick={() => void onDownloadAllEmails()} type="button">⬇ Baixar lista completa ({people.leadsTotal ?? rows.length})</button>
      </div>
      {rows.length ? (
        <div className="pn-table-wrap"><table className="pn-table">
          <thead><tr><th>E-mail</th><th>Aceitou receber em</th><th></th></tr></thead>
          <tbody>{rows.map((l) => <tr key={l.email}><td>{l.email}</td><td>{when(l.at)}</td><td><TestButton onConfirm={() => onMarkTest("email", l.email)} /></td></tr>)}</tbody>
        </table></div>
      ) : <p className="pn-empty">Ainda ninguém na lista.</p>}
    </>
  );
}

/** Em que tela da Luna as pessoas param. */
function LunaScreens({ rows }: { rows?: Array<{ label: string; total: number }> }) {
  const first = rows?.[0]?.total ?? 0;
  if (!rows?.length || !first) return <p className="pn-empty">Ainda sem dados neste período. Conta a partir de 29/12/2026.</p>;
  const lost = rows.map((r, i) => (i < rows.length - 1 ? Math.max(0, r.total - rows[i + 1].total) : 0));
  const worst = Math.max(...lost);
  return (
    <div className="pn-table-wrap"><table className="pn-table" style={{ minWidth: 0 }}>
      <thead><tr><th>Tela</th><th>Chegaram</th><th>Pararam</th></tr></thead>
      <tbody>{rows.map((r, i) => (
        <tr key={r.label}>
          <td style={{ whiteSpace: "normal" }}>{i + 1}. {r.label}<div aria-hidden="true" style={{ height: 6, borderRadius: 3, marginTop: 6, background: "#f2d38b", width: `${Math.min(100, (r.total / first) * 100)}%`, minWidth: r.total ? 4 : 0 }} /></td>
          <td>{r.total}<br /><small>{pct(r.total, first)}</small></td>
          <td>{i === rows.length - 1 ? "—" : lost[i] ? <>{lost[i]}<br /><small>{pct(lost[i], r.total)}{lost[i] === worst ? " · maior perda" : ""}</small></> : "0"}</td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}

/** Link que abre a Luna sem pagar, para o dono testar. */
function TestPass({ adminKey }: { adminKey: string }) {
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  async function call(cancel: boolean) {
    setNote("");
    try {
      const response = await fetch("/api/painel/passe", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-key": adminKey }, body: JSON.stringify({ cancel }) });
      const result = await response.json() as { pass?: string; days?: number; error?: string };
      if (!response.ok) throw new Error(result.error || "Não deu certo agora.");
      setLink(result.pass ? `${window.location.origin}/?modo=teste#teste=${result.pass}` : "");
      setNote(cancel ? "Todos os links de teste foram cancelados." : `Vale por ${result.days} dias. Quem tiver o link abre tudo sem pagar: não compartilhe.`);
    } catch (e) { setNote(e instanceof Error ? e.message : "Não deu certo agora."); }
  }
  return (
    <section>
      <div className="pn-tools">
        <b>Modo teste da Luna</b>
        <button className="pn-link" onClick={() => void call(false)} type="button">Criar link de teste</button>
        {link ? <a className="pn-link" href={link} rel="noreferrer" target="_blank">Abrir aqui</a> : null}
        {link ? <button className="pn-link" onClick={() => void navigator.clipboard.writeText(link).then(() => setNote("Link copiado. Abra no celular.")).catch(() => setNote("Não consegui copiar. Segure o dedo em Abrir aqui e copie o link."))} type="button">Copiar para o celular</button> : null}
        <button className="pn-link pn-muted" onClick={() => void call(true)} type="button">Cancelar links</button>
      </div>
      {note ? <p className="pn-note">{note}</p> : null}
    </section>
  );
}

export default function PainelClient() {
  const [key, setKey] = useState("");
  const [days, setDays] = useState(7);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("resumo");
  const [people, setPeople] = useState<People | null>(null);
  const [search, setSearch] = useState("");

  const load = useCallback(async (secret: string, period: number) => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/painel?dias=${period}`, { headers: { "x-admin-key": secret }, cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Não foi possível carregar.");
      setData(payload as Data);
      try { window.localStorage.setItem(KEY, secret); } catch { /* sem armazenamento */ }
      const peopleResponse = await fetch(`/api/painel/pessoas?dias=${period}`, { headers: { "x-admin-key": secret }, cache: "no-store" });
      if (peopleResponse.ok) setPeople(await peopleResponse.json() as People);
    } catch (e) {
      setData(null);
      setError(e instanceof Error ? e.message : "Erro ao carregar.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    let saved = "";
    try { saved = window.localStorage.getItem(KEY) || ""; } catch { /* ignora */ }
    if (saved) { setKey(saved); void load(saved, 7); }
  }, [load]);

  async function downloadAllEmails() {
    try {
      const response = await fetch("/api/painel/pessoas?dias=1&emails=todos", { headers: { "x-admin-key": key }, cache: "no-store" });
      if (!response.ok) throw new Error("Não foi possível baixar a lista.");
      const all = (await response.json()) as People;
      downloadCsv("astroia-emails-completo.csv", [["E-mail", "Aceitou em"], ...all.leads.map((l) => [l.email, when(l.at)])]);
    } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível baixar a lista."); }
  }

  async function markTest(kind: "order" | "map" | "email", id: string) {
    try {
      const response = await fetch("/api/painel/teste", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-key": key }, body: JSON.stringify({ kind, id, test: true }) });
      if (!response.ok) throw new Error((await response.json()).error || "Não foi possível marcar.");
      await load(key, days);
    } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível marcar."); }
  }

  async function resetFunnel() {
    try {
      const response = await fetch("/api/painel/zerar", { method: "POST", headers: { "x-admin-key": key } });
      if (!response.ok) throw new Error((await response.json()).error || "Não foi possível zerar.");
      await load(key, days);
    } catch (e) { setError(e instanceof Error ? e.message : "Não foi possível zerar."); }
  }

  function submit(event: FormEvent) { event.preventDefault(); if (key) void load(key, days); }
  function period(value: number) { setDays(value); if (key) void load(key, value); }
  function logout() { try { window.localStorage.removeItem(KEY); } catch { /* ignora */ } setKey(""); setData(null); }

  const t = data?.totals;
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
          <div className="pn-periods" role="tablist">
            {[1, 7, 30, 90].map((d) => (
              <button aria-pressed={days === d} className={days === d ? "on" : ""} key={d} onClick={() => period(d)} type="button">
                {d === 1 ? "Hoje" : `${d} dias`}
              </button>
            ))}
            <button className="pn-link" onClick={() => void load(key, days)} type="button">{loading ? "Atualizando…" : "↻ Atualizar"}</button>
          </div>

          <TestPass adminKey={key} />

          <div className="pn-tabs" role="tablist">
            {([["resumo", "Resumo"], ["vendas", `Vendas${people ? ` (${people.sales.length})` : ""}`], ["mapas", `Mapas grátis${people ? ` (${people.maps.length})` : ""}`], ["emails", `E-mails${people ? ` (${people.leads.length})` : ""}`]] as Array<[Tab, string]>).map(([id, label]) => (
              <button aria-selected={tab === id} className={tab === id ? "on" : ""} key={id} onClick={() => setTab(id)} role="tab" type="button">{label}</button>
            ))}
          </div>

          {tab !== "resumo" ? (
            <PeopleView onDownloadAllEmails={downloadAllEmails} onMarkTest={markTest} people={people} search={search} setSearch={setSearch} tab={tab} />
          ) : <>
          {t ? (
            <section className="pn-cards">
              <div><span>Visitas</span><strong>{t.visits}</strong></div>
              <div><span>Mapas grátis</span><strong>{t.maps}</strong><small>{pct(t.maps, t.visits)} das visitas</small></div>
              <div><span>Viram a oferta</span><strong>{t.offerViews ?? 0}</strong><small>{pct(t.offerViews ?? 0, t.maps)} dos mapas</small></div>
              <div><span>Abriram a compra</span><strong>{t.offerOpens ?? 0}</strong><small>{pct(t.offerOpens ?? 0, t.offerViews ?? 0)} de quem viu</small></div>
              <div><span>Viram a 2ª oferta</span><strong>{t.exitViews ?? 0}</strong><small>{pct(t.exitViews ?? 0, t.offerOpens ?? 0)} de quem abriu · ao tentar fechar o pagamento</small></div>
              <div><span>Clicaram em pagar</span><strong>{t.checkouts}</strong><small>{pct(t.checkouts, t.offerOpens ?? 0)} de quem abriu{t.pix ? ` · ${t.pix} Pix gerados` : ""}</small></div>
              <div><span>Vendas</span><strong>{t.sales}</strong><small>{pct(t.sales, t.maps)} dos mapas</small></div>
              <div><span>Faturamento</span><strong>{money(t.revenue)}</strong><small>ticket médio {t.sales ? money(t.revenue / t.sales) : "—"}</small></div>
              <div><span>Reembolsos</span><strong>{data.refunds.count}</strong><small>{money(data.refunds.value)}</small></div>
            </section>
          ) : null}

          <h2>Onde as pessoas param na Luna</h2>
          <p className="pn-note">Cada aparelho conta uma vez por tela. O modo teste não entra.</p>
          <LunaScreens rows={data.luna} />

          <div className="pn-reset">
            <span>Fez testes? Zere as contagens de <b>Viram a oferta</b>, <b>Abriram a compra</b>, <b>Clicaram em pagar</b>, <b>Pix gerados</b> e <b>telas da Luna</b> registradas até agora (visitas, mapas e vendas não mudam).</span>
            <TestButton label="Zerar funil até agora" confirmLabel="Sim, zerar" onConfirm={resetFunnel} />
          </div>

          {!data.meta.pixel ? <p className="pn-note">Pixel da Meta ainda não configurado (META_PIXEL_ID).</p>
            : !data.meta.capi ? <p className="pn-note">Pixel ativo. Falta o token da API de Conversões (META_CAPI_TOKEN).</p> : null}

          <h2>De onde vêm</h2>
          <FunnelTable first="Origem" rows={data.bySource.map((r) => ({ ...r, label: r.source }))} />

          <h2>Campanhas (utm_campaign)</h2>
          <FunnelTable first="Campanha" rows={data.byCampaign.map((r) => ({ ...r, label: r.campaign, hint: r.source }))} />

          <h2>Anúncios (utm_content)</h2>
          {data.byAd?.length ? (
            <FunnelTable first="Anúncio" rows={data.byAd.map((r) => ({ ...r, label: r.ad, hint: r.campaign }))} />
          ) : <p className="pn-note">Aparece aqui quando os anúncios tiverem utm_content={"{{ad.name}}"} nos Parâmetros de URL.</p>}

          <h2>Idade de quem faz o mapa</h2>
          <p className="pn-note">Só mapas feitos “para mim” (a idade é de quem preencheu). ★ = faixa que mais faz mapa.</p>
          <PeopleTable first="Idade" rows={data.byAge} />

          <h2>Região de onde acessam</h2>
          <p className="pn-note">Pela conexão de internet, no momento em que fizeram o mapa (conta a partir de 25/10/2026).</p>
          <PeopleTable first="Região" rows={data.byRegionNow} />
          {data.byStateNow?.length ? <PeopleTable first="Estado" rows={data.byStateNow} /> : null}

          <h2>Região onde nasceram</h2>
          <p className="pn-note">Pela cidade de nascimento informada no mapa (vale para todos os mapas).</p>
          <PeopleTable first="Região" rows={data.byRegionBorn} />

          <h2>Para quem é o mapa</h2>
          <PeopleTable first="Mapa feito" rows={data.byRecipient} />

          <h2>Por dia</h2>
          <FunnelTable first="Dia" rows={data.byDay.map((r) => ({ ...r, label: r.day.split("-").reverse().join("/") }))} />

          <h2>Produtos</h2>
          {data.products.length ? (
            <div className="pn-table-wrap"><table className="pn-table">
              <thead><tr><th>Compra</th><th>Pedidos</th><th>Faturamento</th></tr></thead>
              <tbody>{data.products.map((p) => <tr key={p.items}><td>{items(p.items)}</td><td>{p.orders}</td><td>{money(p.revenue)}</td></tr>)}</tbody>
            </table></div>
          ) : <p className="pn-empty">Nenhuma venda neste período.</p>}

          <h2>Últimas vendas</h2>
          {data.recent.length ? (
            <div className="pn-table-wrap"><table className="pn-table">
              <thead><tr><th>Quando</th><th>Compra</th><th>Valor</th><th>Origem</th></tr></thead>
              <tbody>{data.recent.map((s, i) => (
                <tr key={i}>
                  <td>{new Date(s.at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</td>
                  <td>{items(s.items)}</td><td>{money(s.value)}</td>
                  <td>{s.source}{s.campaign ? <small> · {s.campaign}</small> : null}</td>
                </tr>
              ))}</tbody>
            </table></div>
          ) : <p className="pn-empty">Nenhuma venda neste período.</p>}
          </>}
          {error ? <p className="pn-error">{error}</p> : null}
        </>
      )}
    </main>
  );
}
