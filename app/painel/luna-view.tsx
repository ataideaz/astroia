"use client";

import { items, money, pct } from "./parts";

type Bucket = { visits: number; made: number; read: number; opened: number; checkouts: number; sales: number; revenue: number };
type Row = Bucket & { label: string; hint?: string };
type Group = { label: string; made: number; checkouts: number; sales: number };
export type LunaData = {
  days: number; totals: Bucket; screens: Array<{ label: string; total: number }>; origins: Array<{ label: string; total: number }>; withDuo: number;
  returning: { made: number; checkouts: number; sales: number }; invite: number;
  refunds: { count: number; value: number };
  byAd: Row[]; bySource: Row[]; byDay: Row[]; boxes: Group[]; words: Group[]; ages: Group[]; sexes: Group[]; states: Group[];
  products: Array<{ items: string; orders: number; revenue: number }>;
  meta: { pixel: boolean; capi: boolean };
};

/** Visitas suficientes para uma porcentagem dizer alguma coisa. */
const ENOUGH = 30;

function Funnel({ t }: { t: Bucket }) {
  const steps: Array<[string, number]> = [["Visitaram", t.visits], ["Terminaram o jogo grátis", t.made], ["Leram a caixa grátis", t.read], ["Abriram a compra", t.opened], ["Clicaram em pagar", t.checkouts], ["Compras pagas", t.sales]];
  const top = Math.max(1, ...steps.map((s) => s[1]));
  // Maior perda = onde sobra a menor fatia de quem chegou até ali.
  let worst = 0;
  const kept = (i: number) => (steps[i - 1][1] ? steps[i][1] / steps[i - 1][1] : 1);
  for (let i = 1; i < steps.length; i += 1) if (steps[i - 1][1] >= 5 && kept(i) < 1 && (!worst || kept(i) < kept(worst))) worst = i;
  return (
    <>
      <ol className="pn-funnel">
        {steps.map(([label, total], i) => (
          <li className={i === worst && worst ? "worst" : ""} key={label}>
            <span>{label}</span>
            <i aria-hidden="true"><b style={{ width: `${(total / top) * 100}%` }} /></i>
            <strong>{total}</strong>
            <small>{i ? (steps[i - 1][1] ? `${pct(total, steps[i - 1][1])} do passo anterior` : "—") : "início"}{i === worst && worst ? " · maior perda" : ""}</small>
          </li>
        ))}
      </ol>
      <p className="pn-note">{t.visits < ENOUGH
        ? `Ainda são ${t.visits} visitas. Espere pelo menos ${ENOUGH} antes de tirar conclusões.`
        : worst ? <>O maior aperto está entre <b>{steps[worst - 1][0].toLowerCase()}</b> e <b>{steps[worst][0].toLowerCase()}</b>: de {steps[worst - 1][1]}, seguiram {steps[worst][1]}. Comece a melhorar por aí.</> : "Ninguém se perdeu no caminho neste período."}</p>
    </>
  );
}

function Screens({ rows }: { rows: LunaData["screens"] }) {
  const first = rows[0]?.total ?? 0;
  if (!first) return <p className="pn-empty">Ainda sem dados neste período.</p>;
  const lost = rows.map((r, i) => (i < rows.length - 1 ? Math.max(0, r.total - rows[i + 1].total) : 0));
  const worst = Math.max(...lost);
  return (
    <div className="pn-table-wrap"><table className="pn-table pn-fit">
      <thead><tr><th>Tela</th><th>Chegaram</th><th>Pararam</th></tr></thead>
      <tbody>{rows.map((r, i) => (
        <tr key={r.label}>
          <td>{i + 1}. {r.label}<div aria-hidden="true" className="pn-bar" style={{ width: `${Math.min(100, (r.total / first) * 100)}%`, minWidth: r.total ? 4 : 0 }} /></td>
          <td>{r.total}<br /><small>{pct(r.total, first)}</small></td>
          <td>{i === rows.length - 1 ? "—" : lost[i] ? <>{lost[i]}<br /><small>{pct(lost[i], r.total)}{lost[i] === worst ? " · maior perda" : ""}</small></> : "0"}</td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}

function Traffic({ rows, first }: { rows: Row[]; first: string }) {
  if (!rows.length) return <p className="pn-empty">Ainda sem dados neste período.</p>;
  return (
    <div className="pn-table-wrap"><table className="pn-table">
      <thead><tr><th>{first}</th><th>Visitas</th><th>Fizeram</th><th>Abriram a compra</th><th>Clicaram em pagar</th><th>Vendas</th><th>Faturamento</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.label + (r.hint || "")}>
          <td>{r.label}{r.hint ? <><br /><small>{r.hint}</small></> : null}</td>
          <td>{r.visits}</td><td>{r.made} <small>{pct(r.made, r.visits)}</small></td><td>{r.opened} <small>{pct(r.opened, r.made)}</small></td>
          <td>{r.checkouts}</td><td>{r.sales} <small>{pct(r.sales, r.made)}</small></td><td>{money(r.revenue)}</td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}

function Groups({ rows, first, share }: { rows: Group[]; first: string; share?: number }) {
  if (!rows.length) return <p className="pn-empty">Ainda sem dados neste período.</p>;
  const total = share ?? rows.reduce((sum, r) => sum + r.made, 0), top = Math.max(...rows.map((r) => r.made));
  return (
    <div className="pn-table-wrap"><table className="pn-table pn-fit">
      <thead><tr><th>{first}</th><th>Pessoas</th><th>Compraram</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.label}>
          <td>{r.label}<div aria-hidden="true" className="pn-bar" style={{ width: `${(r.made / top) * 100}%` }} /></td>
          <td>{r.made} <small>{pct(r.made, total)}</small></td><td>{r.sales} <small>{pct(r.sales, r.made)}</small></td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}

export default function LunaView({ data, onInvite }: { data: LunaData; onInvite: () => void }) {
  const t = data.totals;
  return (
    <>
      <section className="pn-cards pn-main">
        <div><span>Faturamento</span><strong>{money(t.revenue)}</strong><small>{data.refunds.count ? `${data.refunds.count} reembolso(s): ${money(data.refunds.value)}` : "sem reembolsos"}</small></div>
        <div><span>Vendas</span><strong>{t.sales}</strong><small>{pct(t.sales, t.made)} de quem fez a Luna</small></div>
        <div><span>Ticket médio</span><strong>{t.sales ? money(t.revenue / t.sales) : "—"}</strong><small>{data.withDuo} com “Nós dois”</small></div>
        <div><span>Cada visita rende</span><strong>{t.visits ? money(t.revenue / t.visits) : "—"}</strong><small>teto por clique em anúncio</small></div>
      </section>

      <h2>Do clique à venda</h2>
      <Funnel t={t} />

      <h2>Quem já conhecia o AstroIA</h2>
      <section className="pn-cards">
        <div><span>Do mapa antigo que fizeram a Luna</span><strong>{data.returning.made}</strong><small>compras: {data.returning.sales}</small></div>
        <div><span>Ainda dá para convidar</span><strong>{data.invite}</strong><small>aceitaram e-mails e não fizeram a Luna</small><button className="pn-link" onClick={onInvite} type="button">Ver a lista</button></div>
      </section>

      <h2>Qual vídeo ou anúncio vende</h2>
      <p className="pn-note">Aparece pelo link de cada vídeo: carta, raspa, casal-ok e pastel são os 4 Shorts.</p>
      <Traffic first="Vídeo ou anúncio" rows={data.byAd} />

      <h2>De onde vêm</h2>
      <Traffic first="Origem" rows={data.bySource} />

      <h2>Tela por tela: onde param</h2>
      <p className="pn-note">Cada aparelho conta uma vez por tela. O modo teste não entra.</p>
      <Screens rows={data.screens} />

      <h2>Por onde abrem a oferta</h2>
      {data.origins.length ? (
        <div className="pn-table-wrap"><table className="pn-table pn-fit">
          <thead><tr><th>Onde tocaram</th><th>Vezes</th></tr></thead>
          <tbody>{data.origins.map((o) => <tr key={o.label}><td>{o.label}<div aria-hidden="true" className="pn-bar" style={{ width: `${(o.total / data.origins[0].total) * 100}%` }} /></td><td>{o.total}</td></tr>)}</tbody>
        </table></div>
      ) : <p className="pn-empty">Começa a contar com a oferta dos 10 temas.</p>}

      <div className="pn-two">
        <section><h2>Tema que escolhem na caixa grátis</h2><Groups first="Tema" rows={data.boxes} /></section>
        <section><h2>Planetas que estouram</h2><Groups first="Palavra" rows={data.words} share={t.made} /></section>
        <section><h2>Homens e mulheres</h2><Groups first="Quem fez" rows={data.sexes} /><p className="pn-empty">Estimativa pelo primeiro nome, só de quem chegou até o fim do jogo.</p></section>
        <section><h2>Idade</h2><Groups first="Idade" rows={data.ages} /></section>
        <section><h2>Estado de onde acessam</h2><Groups first="Estado" rows={data.states} /></section>
      </div>

      <h2>O que compram</h2>
      {data.products.length ? (
        <div className="pn-table-wrap"><table className="pn-table pn-fit">
          <thead><tr><th>Compra</th><th>Pedidos</th><th>Faturamento</th></tr></thead>
          <tbody>{data.products.map((p) => <tr key={p.items}><td>{items(p.items)}</td><td>{p.orders}</td><td>{money(p.revenue)}</td></tr>)}</tbody>
        </table></div>
      ) : <p className="pn-empty">Nenhuma venda neste período.</p>}

      <h2>Por dia</h2>
      <Traffic first="Dia" rows={data.byDay.map((r) => ({ ...r, label: r.label.split("-").reverse().join("/") }))} />

      {!data.meta.pixel ? <p className="pn-note">Pixel da Meta ainda não configurado (META_PIXEL_ID).</p>
        : !data.meta.capi ? <p className="pn-note">Pixel ativo. Falta o token da API de Conversões (META_CAPI_TOKEN).</p> : null}
    </>
  );
}
