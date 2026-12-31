"use client";

import { useState } from "react";

/** Link que abre a Luna sem pagar, para o dono testar. giftOnly: a versão da aba Presente de casal. */
export default function TestPass({ adminKey, giftOnly, price }: { adminKey: string; giftOnly?: boolean; price?: string }) {
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const gift = link.replace("/?modo=teste#", "/presente#");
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
  if (giftOnly) return (
    <section>
      <h2>Modo teste</h2>
      <div className="pn-tools">
        {link ? <>
          <a className="pn-link" href={gift} rel="noreferrer" target="_blank">Abrir aqui</a>
          <button className="pn-link" onClick={() => void navigator.clipboard.writeText(gift).then(() => setNote("Link copiado. Abra no celular.")).catch(() => setNote("Não consegui copiar. Segure o dedo em Abrir aqui e copie o link."))} type="button">Copiar para o celular</button>
        </> : <button className="pn-link" onClick={() => void call(false)} type="button">Criar link de teste</button>}
        <button className="pn-link pn-muted" onClick={() => void call(true)} type="button">Cancelar todos os links de teste</button>
      </div>
      <p className="pn-note">{note || <>Na tela do preço, escolha <b>Liberar sem pagar (teste)</b> ou faça um Pix de verdade. O Pix cobra {price} mesmo; depois, use <b>Marcar como teste</b> em Pedidos para tirar das contas.</>}</p>
    </section>
  );
  return (
    <section>
      <div className="pn-tools">
        <b>Testar sem pagar (Luna e presente)</b>
        <button className="pn-link" onClick={() => void call(false)} type="button">Criar link de teste</button>
        {link ? <a className="pn-link" href={link} rel="noreferrer" target="_blank">Abrir aqui</a> : null}
        {link ? <button className="pn-link" onClick={() => void navigator.clipboard.writeText(link).then(() => setNote("Link copiado. Abra no celular.")).catch(() => setNote("Não consegui copiar. Segure o dedo em Abrir aqui e copie o link."))} type="button">Copiar para o celular</button> : null}
        {link ? <a className="pn-link" href={gift} rel="noreferrer" target="_blank">Abrir o presente de casal</a> : null}
        {link ? <button className="pn-link" onClick={() => void navigator.clipboard.writeText(gift).then(() => setNote("Link do presente copiado. Abra no celular.")).catch(() => setNote("Não consegui copiar. Segure o dedo em Abrir o presente de casal e copie o link."))} type="button">Copiar o presente</button> : null}
        <button className="pn-link pn-muted" onClick={() => void call(true)} type="button">Cancelar links</button>
      </div>
      {note ? <p className="pn-note">{note}</p> : null}
    </section>
  );
}

