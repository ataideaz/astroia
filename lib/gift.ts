// Presente de casal (piloto): confere o que a pessoa escreveu, junta a leitura dos dois e guarda por 30 dias.
import { MoonPhase } from "astronomy-engine";
import { ASKS, COLORS, GIFT_WORDS, VOUCHERS, WHO, type Color, type GiftInput, type GiftView } from "../app/presente/gift-data";
import { database, digest } from "./guest-reports";
import { adultBirthDate, lunaDuo } from "./luna";

const DAYS = 30, MAX_PHOTOS = 4, MAX_PHOTO = 300000;
const line = (value: unknown, max: number) => (typeof value === "string" ? value.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "");
const block = (value: unknown, max: number) => (typeof value === "string" ? value.replace(/\r/g, "").replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, max) : "");
const picks = (value: unknown, size: number, max: number) => (Array.isArray(value) ? [...new Set(value.map(Number))].filter((i) => Number.isInteger(i) && i >= 0 && i < size).slice(0, max) : []);
const color = (value: unknown, other: Color) => (COLORS.includes(value as Color) ? (value as Color) : other);

function sinceDate(value: unknown) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? ""));
  const date = match ? new Date(Date.UTC(+match[1], +match[2] - 1, +match[3])) : null;
  // Meio-dia do dia escolhido, no fuso de Brasília, precisa já ter começado.
  if (!match || !date || date.getUTCDate() !== +match[3] || +match[1] < 1940 || date.getTime() > Date.now() - 3 * 3600000) throw new Error("Confira a data em que vocês começaram.");
  return match[0];
}

export function cleanGift(raw: unknown): GiftInput {
  const g = (raw && typeof raw === "object" ? raw : {}) as Partial<Record<keyof GiftInput, unknown>>;
  const from = line(g.from, 18), to = line(g.to, 18);
  if (!from || !to) throw new Error("Preencha os dois nomes.");
  const source = (g.answers && typeof g.answers === "object" ? g.answers : {}) as Record<string, unknown>;
  const answers: Record<string, string> = {};
  for (const { id } of ASKS) { const text = block(source[id], 280); if (text) answers[id] = text; }
  if (Object.keys(answers).length < 2) throw new Error("Responda pelo menos 2 perguntas. É o que deixa o presente único.");
  const letter = block(g.letter, 900);
  if (letter.length < 10) throw new Error("Escreva o recado final.");
  const words = picks(g.words, GIFT_WORDS.length, 3);
  if (words.length !== 3) throw new Error("Escolha 3 palavras.");
  const who = Array.isArray(g.who) && g.who.length === WHO.length && g.who.every((x) => x === 0 || x === 1) ? (g.who as number[]) : [];
  const photos = Array.isArray(g.photos) ? g.photos : [];
  if (photos.length > MAX_PHOTOS || photos.some((p) => typeof p !== "string" || p.length > MAX_PHOTO || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(p))) throw new Error("Não consegui usar uma das fotos. Tente outra.");
  return { from, to, fromBirth: adultBirthDate(g.fromBirth), toBirth: adultBirthDate(g.toBirth), since: sinceDate(g.since), fromColor: color(g.fromColor, "teal"), toColor: color(g.toColor, "pink"), answers, words, who, vouchers: picks(g.vouchers, VOUCHERS.length, 3), photos: photos as string[], letter };
}

const MOONS: Array<[string, string]> = [
  ["Lua nova", "A noite estava escura, e a história de vocês estava só começando."],
  ["Lua crescente", "A Lua estava crescendo. Vocês também."],
  ["Lua cheia", "A Lua estava cheia, como quem não queria perder a cena."],
  ["Lua minguante", "A Lua estava se recolhendo, e vocês ficaram com a noite."],
];
const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

/** O que quem recebe vê. A leitura é escrita para quem recebe ("você"). */
export function giftView(g: GiftInput, example = false): GiftView {
  const start = new Date(`${g.since}T21:00:00-03:00`), phase = MoonPhase(start);
  const moon = MOONS[phase < 22.5 || phase >= 337.5 ? 0 : phase < 157.5 ? 1 : phase < 202.5 ? 2 : 3];
  // Luas cheias desde aquele dia: quantas vezes a fase passou de 180 graus.
  const fullMoons = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000 / 29.530588 + (phase + 180) / 360) - (phase >= 180 ? 1 : 0));
  const duo = lunaDuo({ name: g.to, birthDate: g.toBirth, picks: [0, 1, 2], card: 0 }, { name: g.from, birthDate: g.fromBirth, saves: 0, mate: "a", picks: [0, 1, 2], card: 0, phase: 1 });
  return {
    from: g.from, to: g.to, fromColor: g.fromColor, toColor: g.toColor, since: g.since, ...(example ? { example } : {}),
    sky: { moon: Math.round(phase), name: moon[0], line: moon[1], fullMoons },
    cards: ASKS.filter(({ id }) => g.answers[id]).map(({ id, title }) => ({ title, text: g.answers[id] })),
    who: g.who ?? [], words: g.words.map((i) => GIFT_WORDS[i]), vouchers: g.vouchers.map((i) => VOUCHERS[i]), photos: g.photos, letter: g.letter,
    pair: { type: duo.type, lead: /<p class="lead">(.*?)<\/p>/.exec(duo.parts[1].html)?.[1] ?? "", love: duo.parts[0].html, months: MONTHS.filter((_, i) => duo.months[i].level === 2), ideas: duo.ideas.slice(0, 6) },
  };
}

const token = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
const good = (value: unknown): value is string => typeof value === "string" && /^[a-f0-9]{32}$/.test(value);
const clean = async () => { await (await database()).prepare("DELETE FROM gifts WHERE created_at < ?").bind(Date.now() - DAYS * 86400000).run(); };

export async function saveGift(g: GiftInput) {
  const id = token(), key = token();
  await clean();
  await (await database()).prepare("INSERT INTO gifts (token_hash, key_hash, gift_json, created_at) VALUES (?, ?, ?, ?)").bind(await digest(`gift:${id}`), await digest(`gift-key:${key}`), JSON.stringify(g), Date.now()).run();
  return { id, key, days: DAYS };
}
export async function openGift(id: unknown) {
  await clean();
  const row = good(id) ? await (await database()).prepare("SELECT gift_json FROM gifts WHERE token_hash = ?").bind(await digest(`gift:${id}`)).first<{ gift_json: string }>() : null;
  if (!row) throw new Error("Este presente não está mais no ar. Peça um link novo para quem te mandou.");
  return giftView(JSON.parse(row.gift_json) as GiftInput);
}
/** Só quem criou tem a chave de apagar. */
export async function removeGift(id: unknown, key: unknown) {
  if (!good(id) || !good(key)) throw new Error("Não consegui apagar.");
  const result = await (await database()).prepare("DELETE FROM gifts WHERE token_hash = ? AND key_hash = ?").bind(await digest(`gift:${id}`), await digest(`gift-key:${key}`)).run();
  if (!result.meta?.changes) throw new Error("Este presente já tinha sido apagado.");
}

const scene = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${body}</svg>`)}`;
const bird = (x: number, y: number, s: number, c: string, d: string) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-38-42l-6-34 34 16zM38-42l6-34-34 16z" fill="${d}"/><path d="M0-62c40 0 48 36 46 68S24 62 0 62-44 38-46 6-40-62 0-62z" fill="${c}"/><ellipse cy="34" rx="28" ry="26" fill="#ffe9c9"/><circle cx="-19" cy="-18" r="17" fill="#fff"/><circle cx="19" cy="-18" r="17" fill="#fff"/><path d="M-29-16q10-13 20 0M9-16q10-13 20 0" stroke="#3a0a32" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0-12l-7 6 7 11 7-11z" fill="#ff8a3d"/></g>`;
const two = (y: number) => bird(160, y, 1, "#35b8ae", "#148f8a") + bird(246, y, 1, "#f58ab0", "#d9487f");
/** Casal inventado, para mostrar como fica. */
export const exampleGift = () => giftView({
  from: "Léo", to: "Bia", fromBirth: "1994-08-11", toBirth: "1996-03-02", since: "2022-06-18", fromColor: "teal", toColor: "pink",
  answers: {
    memory: "A gente voltou a pé na chuva porque o ônibus não passou. Você tirou o tênis e foi rindo o caminho todo. Naquele dia eu soube.",
    detail: "Você canta a música errada com uma certeza que dá até vontade de mudar a letra original.",
    thanks: "Quando eu perdi o emprego, você não deu conselho nenhum. Só fez café e sentou do meu lado. Era tudo o que eu precisava.",
    unsaid: "Eu falo pouco, mas quando acontece uma coisa boa no meu dia, a primeira pessoa que eu quero avisar é você.",
    future: "Em 2027, quero que a gente veja o mar no inverno, com casaco, garrafa de café e sem hora para voltar.",
  },
  words: [2, 4, 10], who: [0, 1, 1, 0, 0], vouchers: [0, 2, 4], letter: "Bia,\n\neu podia ter comprado qualquer coisa, mas queria te dar algo que só eu podia dar: o que eu vejo quando olho para você.\n\nObrigado por fazer a vida comum ser a minha parte preferida.\n\nTe amo. Na chuva também.",
  photos: [
    scene(`<path fill="#ffb35c" d="M0 0h400v400H0z"/><circle cx="200" cy="200" r="78" fill="#ffe14d"/><path fill="#2f8fc4" d="M0 210h400v190H0z"/><path fill="#ffe9c9" d="M0 316q200-46 400 0v84H0z"/>${two(290)}`),
    scene(`<path fill="#3c4c8c" d="M0 0h400v400H0z"/><path stroke="#b8c9ff" stroke-width="4" d="M40 30l-14 44M110 70l-14 44M330 40l-14 44M370 130l-14 44M60 160l-14 44M200 20l-14 44"/><path d="M90 200a112 100 0 0 1 226 0z" fill="#ff5c8a"/><path d="M203 200v80" stroke="#ffe14d" stroke-width="7"/><path fill="#27336b" d="M0 336h400v64H0z"/>${two(282)}`),
    scene(`<path fill="#7a2f5f" d="M0 0h400v400H0z"/><path fill="#ffe14d" d="M60 50h110v110H60z"/><path stroke="#7a2f5f" stroke-width="8" d="M115 50v110M60 105h110"/>${two(230)}<path fill="#c98548" d="M0 296h400v104H0z"/><path fill="#fff" d="M120 262h46v36h-46zM238 262h46v36h-46z"/><path d="M134 250q-8-12 0-22M252 250q-8-12 0-22" stroke="#fff" stroke-width="5" fill="none"/>`),
  ],
}, true);
