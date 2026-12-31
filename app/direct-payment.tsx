"use client";

import { useEffect, useRef, useState } from "react";

// Pagamento dentro do AstroIA (Checkout Bricks do Mercado Pago): Pix e cartão,
// sem login e sem criar conta. Os dados do cartão ficam nos campos seguros do
// Mercado Pago; o nosso servidor recebe só um token.

type BrickController = { unmount: () => void };
type MercadoPagoSdk = new (publicKey: string, options?: { locale?: string }) => {
  bricks: () => { create: (type: string, containerId: string, settings: unknown) => Promise<BrickController> };
};
declare global {
  interface Window { MercadoPago?: MercadoPagoSdk; MP_DEVICE_SESSION_ID?: string }
}

let sdkPromise: Promise<void> | null = null;
function loadSdk() {
  if (window.MercadoPago) return Promise.resolve();
  if (!sdkPromise) {
    sdkPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://sdk.mercadopago.com/js/v2";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => { sdkPromise = null; reject(new Error("sdk")); };
      document.head.appendChild(script);
    });
  }
  return sdkPromise;
}

/** Identificação do aparelho, recomendada pelo Mercado Pago contra recusas por segurança. */
function loadDeviceId() {
  if (window.MP_DEVICE_SESSION_ID || document.getElementById("mp-device")) return;
  const script = document.createElement("script");
  script.id = "mp-device"; script.src = "https://www.mercadopago.com/v2/security.js"; script.async = true;
  script.setAttribute("view", "checkout");
  document.head.appendChild(script);
}

export type PixInfo = { code: string; image: string; url: string };

type Props = {
  publicKey: string;
  amount: number;
  email: string;
  orderId: string;
  reportToken: string;
  onApproved: () => void;
  onPix: (pix: PixInfo) => void;
  onFallback: () => void;
  /** Confere na hora se o pagamento caiu (botão "Já paguei"). */
  onCheck?: () => Promise<void>;
  /** Pix direto: gera o código na hora, sem passar pelo formulário. */
  autoPix?: boolean;
  /** Pix que já veio pronto junto com o pedido (mostra o QR Code na hora). */
  initialPix?: PixInfo | null;
  /** Formulário claro (página da Luna). */
  light?: boolean;
};

const DARK = {
  baseColor: "#f0d69d", baseColorFirstVariant: "#e4bc72", baseColorSecondVariant: "#c9a6ff", buttonTextColor: "#1a1530",
  formBackgroundColor: "#17132f", inputBackgroundColor: "#211b40", textPrimaryColor: "#f4f0ff", textSecondaryColor: "#c7bfe6", outlinePrimaryColor: "#5a4d99",
};
const LIGHT = {
  baseColor: "#b81f56", baseColorFirstVariant: "#9a1546", baseColorSecondVariant: "#7f103a", buttonTextColor: "#ffffff",
  formBackgroundColor: "#ffffff", inputBackgroundColor: "#ffffff", textPrimaryColor: "#3a0a32", textSecondaryColor: "#6b4a63", outlinePrimaryColor: "#f3c6d8",
};

export function DirectPayment({ publicKey, amount, email, orderId, reportToken, onApproved, onPix, onFallback, onCheck, autoPix, initialPix, light }: Props) {
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [pix, setPix] = useState<PixInfo | null>(initialPix?.code ? initialPix : null);
  const [copied, setCopied] = useState(false);
  const [asking, setAsking] = useState("");
  // "pix": gera o Pix direto (1 toque). "brick": formulário do Mercado Pago (cartão).
  const [view, setView] = useState<"pix" | "brick">(autoPix ? "pix" : "brick");
  const controller = useRef<BrickController | null>(null);
  // Leva a tela até o Pix assim que ele começa a ser gerado e quando fica pronto.
  const pixBox = useRef<HTMLDivElement | null>(null);
  // Callbacks em ref: re-renderizar a tela não recria o formulário de pagamento.
  const callbacks = useRef({ onApproved, onPix });
  callbacks.current = { onApproved, onPix };
  const containerId = `mp-brick-${orderId.slice(-8)}-${attempt}`;

  useEffect(() => {
    if (view !== "pix" || pix) return;
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/pay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reportToken, orderId, formData: { payment_method_id: "pix" } }),
        });
        const result = await response.json() as { approved?: boolean; error?: string; pix?: PixInfo | null };
        if (cancelled) return;
        if (result.approved) { callbacks.current.onApproved(); return; }
        if (!response.ok || !result.pix?.code) throw new Error(result.error || "pix");
        setPix(result.pix); callbacks.current.onPix(result.pix);
      } catch {
        if (cancelled) return;
        setMessage("Não deu para gerar o Pix agora. Tente de novo ou pague com cartão.");
        setView("brick");
      }
    })();
    return () => { cancelled = true; };
  }, [view, pix, orderId, reportToken]);

  useEffect(() => {
    if (view !== "brick" || pix) return;
    let cancelled = false;
    setReady(false);
    (async () => {
      try {
        loadDeviceId();
        await loadSdk();
        if (cancelled || !window.MercadoPago) return;
        const mp = new window.MercadoPago(publicKey, { locale: "pt-BR" });
        const brick = await mp.bricks().create("cardPayment", containerId, {
          initialization: { amount, payer: { email } },
          customization: {
            visual: {
              hideFormTitle: true,
              style: {
                theme: light ? "default" : "dark",
                // Cores e tamanhos do AstroIA, com letras maiores.
                customVariables: {
                  ...(light ? LIGHT : DARK),
                  fontSizeSmall: "15px",
                  fontSizeMedium: "17px",
                  fontSizeLarge: "19px",
                  fontSizeExtraLarge: "22px",
                  borderRadiusMedium: "14px",
                  borderRadiusLarge: "18px",
                  formPadding: "18px",
                  inputVerticalPadding: "14px",
                },
              },
            },
            // Só cartão, em 1 vez: o Pix tem botão próprio.
            paymentMethods: { minInstallments: 1, maxInstallments: 1 },
          },
          callbacks: {
            onReady: () => { if (!cancelled) setReady(true); },
            onError: (error: { type?: string }) => {
              console.warn("Mercado Pago Brick", error);
              if (error?.type === "critical" && !cancelled) setFailed(true);
            },
            onSubmit: async (data: Record<string, unknown>, extra?: { cardholderName?: string }) => {
              setMessage("");
              // Nome do cartão e identificação do aparelho ajudam o antifraude a aprovar compras verdadeiras.
              const formData = { ...data, holder: extra?.cardholderName, deviceId: window.MP_DEVICE_SESSION_ID };
              try {
                const response = await fetch("/api/pay", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ reportToken, orderId, formData }),
                });
                const result = await response.json() as { approved?: boolean; status?: string; message?: string; error?: string; pix?: PixInfo | null };
                if (!response.ok) throw new Error(result.error || "Não foi possível processar o pagamento.");
                if (result.approved) { callbacks.current.onApproved(); return; }
                if (result.pix) { setPix(result.pix); callbacks.current.onPix(result.pix); return; }
                if (result.status === "in_process" || result.status === "pending") {
                  setMessage("O banco está analisando o pagamento. Assim que ele aprovar, o conteúdo abre aqui sozinho.");
                  callbacks.current.onPix({ code: "", image: "", url: "" });
                  return;
                }
                throw new Error(result.message || "O pagamento não foi aprovado. Tente outro cartão ou pague com Pix.");
              } catch (error) {
                setMessage(error instanceof Error ? error.message : "Não foi possível processar o pagamento.");
                // Recria o formulário para a pessoa tentar de novo.
                window.setTimeout(() => setAttempt((value) => value + 1), 50);
              }
            },
          },
        });
        if (cancelled) brick.unmount(); else controller.current = brick;
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      try { controller.current?.unmount(); } catch { /* já desmontado */ }
      controller.current = null;
    };
  }, [publicKey, amount, email, orderId, reportToken, containerId, pix, view, light]);

  useEffect(() => {
    if (view !== "pix" && !pix?.code) return;
    const timers: number[] = [];
    const go = (smooth: boolean) => {
      const box = pixBox.current;
      if (!box) return;
      // Rola a janela de pagamento (ou a página) até o topo do bloco do Pix.
      let parent: HTMLElement | null = box.parentElement;
      while (parent && !/(auto|scroll)/.test(getComputedStyle(parent).overflowY)) parent = parent.parentElement;
      const scroller: HTMLElement = parent ?? (document.scrollingElement as HTMLElement);
      const top = box.getBoundingClientRect().top - (parent ? parent.getBoundingClientRect().top : 0) + scroller.scrollTop - 70;
      scroller.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
    };
    timers.push(window.setTimeout(() => go(true), 60));
    // Garantia: se a rolagem suave não andou (alguns celulares), vai direto.
    timers.push(window.setTimeout(() => {
      const box = pixBox.current;
      if (box && box.getBoundingClientRect().top > window.innerHeight * 0.4) go(false);
    }, 700));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [view, pix?.code]);

  async function copyPix() {
    if (!pix?.code) return;
    try {
      await navigator.clipboard.writeText(pix.code);
    } catch {
      const area = document.createElement("textarea");
      area.value = pix.code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* sem cópia */ }
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 12000);
  }

  if (pix?.code) {
    return (
      <div className="dp-pix" ref={pixBox}>
        <h3>Falta só pagar {amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</h3>
        <button className="checkout-primary dp-copy" onClick={copyPix} type="button">
          {copied ? "✓ Copiado! Abra o app do banco" : "Copiar código Pix"}
        </button>
        <ol className="dp-steps">
          <li><b>Copie</b> o código no botão acima</li>
          <li>No app do seu banco, abra <b>Pix</b> e toque em <b>Pix Copia e Cola</b></li>
          <li><b>Cole,</b> confira e confirme</li>
        </ol>
        <div className="dp-bank">
          <b>O que o seu banco vai mostrar</b>
          <dl>
            <dt>Valor</dt><dd>{amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</dd>
            <dt>Para</dt><dd>ATAIDE DE AZEVEDO NETTO</dd>
          </dl>
          <small>É o responsável pelo meuastroia.com.br. O Pix é gerado pelo Mercado Pago, e você tem 7 dias de garantia.</small>
        </div>
        <p className="dp-wait" role="status"><span className="dp-dot" aria-hidden="true" /> {asking || "Pagou, abre aqui sozinho em segundos."}</p>
        {onCheck ? <button className="dp-paid" type="button" disabled={asking === "Conferindo..."} onClick={async () => { setAsking("Conferindo..."); await onCheck(); setAsking("Ainda não caiu. Pode levar alguns segundos."); }}>Já paguei</button> : null}
        <p className="dp-hint">O código vale por 24 horas. Se precisar sair, volte por este aparelho e continue daqui.</p>
        {pix.image ? <details className="dp-more" open={typeof window !== "undefined" && window.innerWidth > 820}><summary>Pagar com outro celular (QR Code)</summary><img alt="QR Code do Pix" className="dp-qr" src={`data:image/png;base64,${pix.image}`} /></details> : null}
        <button className="dp-alt" onClick={() => { setPix(null); setMessage(""); setView("brick"); }} type="button">Prefiro pagar com cartão</button>
      </div>
    );
  }

  if (view === "pix") {
    return (
      <div className="dp-pix" ref={pixBox}>
        <p className="dp-loading">Gerando o seu Pix…</p>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="dp-fallback">
        <p>Não conseguimos abrir o formulário de pagamento aqui.</p>
        <button className="checkout-primary" onClick={onFallback} type="button">Pagar pelo site do Mercado Pago →</button>
      </div>
    );
  }

  return (
    <div className="dp-wrap">
      <div className="dp-trust">
        <span className="dp-trust-icon" aria-hidden="true">🔒</span>
        <div>
          <strong>{amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} em 1 vez, pelo Mercado Pago</strong>
          <small>O número e o código do cartão vão direto para o Mercado Pago. O AstroIA não vê nem guarda.</small>
        </div>
      </div>
      {!ready ? <p className="dp-loading">Carregando pagamento seguro…</p> : null}
      {message ? (
        <div className="dp-refused" role="alert">
          <p className="checkout-payment-message">{message}</p>
          <button className="checkout-primary" onClick={() => { setMessage(""); setView("pix"); }} type="button">Pagar com Pix</button>
        </div>
      ) : null}
      <div className="dp-brick" id={containerId} key={containerId} />
      <ul className="dp-badges" aria-label="Garantias">
        <li><span aria-hidden="true">✓</span> Sem login e sem criar conta</li>
        <li><span aria-hidden="true">✓</span> Liberado na hora</li>
        <li><span aria-hidden="true">✓</span> Garantia de 7 dias</li>
      </ul>
      {message ? null : <button className="dp-alt" onClick={() => setView("pix")} type="button">Prefiro pagar com Pix</button>}
      <button className="dp-alt" onClick={onFallback} type="button">Prefiro pagar pelo site do Mercado Pago</button>
    </div>
  );
}
