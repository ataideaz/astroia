"use client";

import TestPass from "./test-pass";
import { PAY, TestButton, downloadCsv, money, pct, when } from "./parts";

export type GiftData = {
  open: boolean; price: number; sales: number; revenue: number; refunds: number; funnel: Array<[string, number]>;
  ads: Array<{ label: string; hint: string; visits: number; checkouts: number; sales: number; revenue: number }>;
  orders: Array<{ order: string; at: number; email: string | null; name: string | null; value: number; step: string }>;
};
const label = (step: string) => (step === "paid" ? "Pago" : PAY[step] ?? step);

export default function PresenteView({ adminKey, data, onMarkTest }: { adminKey: string; data: GiftData; onMarkTest: (id: string) => Promise<void> }) {
  const top = Math.max(1, ...data.funnel.map(([, n]) => n));
  return (
    <>
      <p className="pn-note">{data.open ? <>O presente está <b>aberto ao público</b>.</> : <>O presente está <b>fechado</b>: só abre com o link do modo teste, aqui embaixo.</>}</p>
      <TestPass adminKey={adminKey} giftOnly price={money(data.price)} />
      <section className="pn-cards pn-main">
        <div><span>Faturamento</span><strong>{money(data.revenue)}</strong><small>{data.refunds ? `${data.refunds} reembolso(s)` : "sem reembolsos"}</small></div>
        <div><span>Presentes vendidos</span><strong>{data.sales}</strong><small>{money(data.price)} cada</small></div>
      </section>
      <h2>Do começo à venda</h2>
      <ol className="pn-funnel">{data.funnel.map(([name, n], i) => <li key={name}><span>{name}</span><i aria-hidden="true"><b style={{ width: `${(n / top) * 100}%` }} /></i><strong>{n}</strong><small>{i ? (data.funnel[i - 1][1] ? `${pct(n, data.funnel[i - 1][1])} do passo anterior` : "—") : "início"}</small></li>)}</ol>
      <p className="pn-note">Os quatro primeiros passos são contados sem identificar ninguém, e o modo teste não entra.</p>
      <h2>Pedidos</h2>
      {data.orders.length ? <>
        <div className="pn-tools"><button className="pn-link" onClick={() => downloadCsv("presentes.csv", [["Data", "E-mail", "Presente", "Valor", "Situação", "Pedido"], ...data.orders.map((o) => [when(o.at), o.email || "", o.name || "", o.value.toFixed(2).replace(".", ","), label(o.step), o.order])])} type="button">⬇ Baixar planilha</button></div>
        <div className="pn-table-wrap"><table className="pn-table">
          <thead><tr><th>Quando</th><th>Presente</th><th>E-mail</th><th>Valor</th><th>Situação</th><th></th></tr></thead>
          <tbody>{data.orders.map((o) => <tr key={o.order}><td>{when(o.at)}</td><td>{o.name || "—"}</td><td>{o.email || "—"}</td><td>{money(o.value)}</td><td><span className={`pn-badge ${o.step === "paid" ? "ok" : /refused|error|refunded/.test(o.step) ? "bad" : "warn"}`}>{label(o.step)}</span></td><td><TestButton onConfirm={() => onMarkTest(o.order)} /></td></tr>)}</tbody>
        </table></div>
      </> : <p className="pn-empty">Nenhum pedido neste período.</p>}
      <h2>De onde vêm</h2>
      {data.ads.length ? <div className="pn-table-wrap"><table className="pn-table">
        <thead><tr><th>Anúncio ou origem</th><th>Visitas</th><th>Clicaram em pagar</th><th>Vendas</th><th>Faturamento</th></tr></thead>
        <tbody>{data.ads.map((a) => <tr key={a.label + a.hint}><td>{a.label}{a.hint !== a.label ? <><br /><small>{a.hint}</small></> : null}</td><td>{a.visits}</td><td>{a.checkouts}</td><td>{a.sales}</td><td>{money(a.revenue)}</td></tr>)}</tbody>
      </table></div> : <p className="pn-empty">Ainda sem dados neste período.</p>}
    </>
  );
}
