import { dayInBrazil, sourceOf, type Attribution } from "./attribution";

/** Telas da Luna, na ordem. O número vai no evento: luna_0, luna_1... */
export const LUNA_SCREENS = [
  "Abriu o site (tela do nome)", "E-mail", "Raspadinha", "Estourar os planetas", "Escolher a carta", "Data de nascimento",
  "Carta do signo", "As 10 caixas de 2027", "Raspou a caixa e leu", "Abriu a compra", "Clicou em pagar", "Pagou",
];
/** Quando a Luna entrou no ar. Antes disso é a fase dos mapas astrais (arquivo no painel). */
export const LUNA_SINCE = Date.parse("2026-12-29T20:00:00Z");
export type LunaScreen = `luna_${number}`;
/** De onde a pessoa abriu a oferta dos 10 temas ("of10" é a versão da oferta). t0..t9 = tema fechado. */
export const OFFER_ORIGIN = /^of10_(t\d|m|d|b|duo)$/;
export type OfferOrigin = `of10_${string}`;
/** Presente de casal: 0 abriu a página, 1 começou, 2 viu a prévia, 3 viu o preço, 4 clicou em pagar (este, só pelo servidor). */
export const GIFT_STEP = /^gift_[0-3]$/;
export type GiftStep = `gift_${number}`;
export type SiteEventType = "visit" | "offer_view" | "offer_open" | "exit_view" | "map" | "checkout" | "pix" | LunaScreen | OfferOrigin | GiftStep;

/** Conta um passo do funil. Anônimo: só dia, tipo e origem. Nunca derruba a requisição. */
export async function recordSiteEvent(type: SiteEventType, attribution: Attribution | null | undefined) {
  try {
    const { env } = await import("cloudflare:workers");
    await env.DB.prepare("INSERT INTO site_events (day, type, source, campaign, ad, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(dayInBrazil(), type, sourceOf(attribution), attribution?.campaign ?? null, attribution?.content ?? null, Date.now()).run();
  } catch {
    // A contagem é só estatística: se falhar, o site segue normal.
  }
}
