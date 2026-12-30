"use client";

import { items, money, pct } from "./parts";

type Bucket = { visits: number; offerViews?: number; offerOpens?: number; exitViews?: number; maps: number; checkouts: number; pix?: number; sales: number; revenue: number };
export type OldData = {
  days: number;
  totals: Bucket;
  refunds: { count: number; value: number };
  byDay: Array<Bucket & { day: string }>;
  bySource: Array<Bucket & { source: string }>;
  byCampaign: Array<Bucket & { campaign: string; source: string }>;
  byAd?: Array<Bucket & { ad: string; campaign: string }>;
  bySex?: PeopleRow[];
  byAge?: PeopleRow[];
  byRecipient?: PeopleRow[];
  byRegionNow?: PeopleRow[];
  byStateNow?: PeopleRow[];
  byRegionBorn?: PeopleRow[];
  products: Array<{ items: string; orders: number; revenue: number }>;
  recent: Array<{ at: number; items: string; value: number; source: string; campaign: string | null }>;
};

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

/** Arquivo da fase dos mapas astrais (antes da Luna). Só leitura. */
export default function OldView({ data }: { data: OldData }) {
  const t = data.totals;
  return (
    <>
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

        <h2>De onde vêm</h2>
        <FunnelTable first="Origem" rows={data.bySource.map((r) => ({ ...r, label: r.source }))} />

        <h2>Campanhas (utm_campaign)</h2>
        <FunnelTable first="Campanha" rows={data.byCampaign.map((r) => ({ ...r, label: r.campaign, hint: r.source }))} />

        <h2>Anúncios (utm_content)</h2>
        {data.byAd?.length ? (
          <FunnelTable first="Anúncio" rows={data.byAd.map((r) => ({ ...r, label: r.ad, hint: r.campaign }))} />
        ) : <p className="pn-note">Aparece aqui quando os anúncios tiverem utm_content={"{{ad.name}}"} nos Parâmetros de URL.</p>}

        <h2>Homens e mulheres</h2>
      <p className="pn-note">Estimativa pelo primeiro nome, só dos mapas feitos “para mim”.</p>
      <PeopleTable first="Quem fez" rows={data.bySex} />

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
    </>
  );
}
