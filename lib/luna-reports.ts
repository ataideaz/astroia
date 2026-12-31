// Luna: cria, lê e atualiza o "Seu 2027" (mesma tabela dos mapas, com kind = "luna").
import { CARDS, WORDS } from "./luna-data";
import { PAIRCARDS } from "./luna-duo";
import { BOX_COUNT, adultBirthDate, duoReady, lunaDuo, lunaFree, lunaFull, signOf, type LunaRecord } from "./luna";
import { database, digest, isOpenStatus, reportRow } from "./guest-reports";
import { parseItems, productPrice, type ProductId } from "./products";
import type { Attribution } from "./attribution";

/** Trocas da pessoa em "Nós dois" depois da primeira leitura. */
const DUO_SAVES = 3;
const cleanName = (value: unknown) => (typeof value === "string" ? value.replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 18) : "");

export const EMAIL_USED = "Esse e-mail já tem um 2027. Abra no aparelho onde você fez ou pelo link que você guardou. Perdeu o link? Toque em Fale com a gente, no fim da página.";
/** Mesma caixa postal escrita de jeitos diferentes: ignora "+algo" e, no Gmail, os pontos. */
function emailKey(email: string) {
  const [user, domain] = email.split("@");
  const base = user.split("+")[0] || user;
  return /^(gmail|googlemail)\.com$/.test(domain) ? `${base.replace(/\./g, "")}@gmail.com` : `${base}@${domain}`;
}
// Um 2027 por e-mail. Os marcados como teste no painel não contam.
const SAME_EMAIL = `SELECT 1 FROM guest_reports WHERE excluded_at IS NULL AND json_extract(analysis_json, '$.kind') = 'luna'
  AND (json_extract(request_json, '$.emailKey') = ? OR json_extract(request_json, '$.email') = ?)`;
const PERSON_USED = "Já existe um 2027 com esse nome e essa data. Abra no aparelho onde você fez ou pelo link que você guardou. Não foi você? Toque em Fale com a gente, no fim da página.";
/** Primeiro nome sem acento + nascimento: a mesma pessoa tentando com outro e-mail. */
const personKey = (name: string, birthDate: string) => `${name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(" ")[0]}|${birthDate}`;
const SAME_PERSON = `SELECT 1 FROM guest_reports WHERE excluded_at IS NULL AND json_extract(analysis_json, '$.kind') = 'luna'
  AND (json_extract(request_json, '$.personKey') = ? OR (json_extract(request_json, '$.birthDate') = ? AND lower(json_extract(request_json, '$.name')) = ?))`;
export async function emailUsed(email: string) {
  return Boolean(await (await database()).prepare(`${SAME_EMAIL} LIMIT 1`).bind(emailKey(email), email).first());
}

/** O 2027 deste e-mail ainda não foi pago? Então a pessoa pode voltar a ele confirmando o nascimento. */
const BY_EMAIL = `SELECT gr.token_hash AS hash, json_extract(gr.request_json, '$.birthDate') AS birth,
  (SELECT COUNT(*) FROM report_orders ro JOIN payment_orders po ON po.id = ro.order_id WHERE ro.token_hash = gr.token_hash AND po.status = 'approved') AS paid
  FROM guest_reports gr WHERE gr.excluded_at IS NULL AND json_extract(gr.analysis_json, '$.kind') = 'luna'
  AND (json_extract(gr.request_json, '$.emailKey') = ? OR json_extract(gr.request_json, '$.email') = ?) ORDER BY paid DESC, gr.created_at DESC LIMIT 1`;
const byEmail = async (email: string) => (await database()).prepare(BY_EMAIL).bind(emailKey(email), email).first<{ hash: string; birth: string; paid: number }>();
export async function canReturn(email: string) {
  const row = await byEmail(email);
  return Boolean(row && !row.paid);
}
/** Mesmo e-mail e mesmo nascimento: nova chave para o mesmo resultado (mesmas cartas, mesma caixa). */
export async function returnToLuna(email: string, birth: unknown) {
  const birthDate = adultBirthDate(birth), row = await byEmail(email);
  if (!row || row.paid) throw new Error(EMAIL_USED);
  if (row.birth !== birthDate) throw new Error("Essa data não bate com a que você me contou. Confira o dia, o mês e o ano.");
  const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
  await (await database()).prepare("INSERT INTO luna_access (alias_hash, token_hash, created_at) VALUES (?, ?, ?)").bind(await digest(token), row.hash, Date.now()).run();
  return token;
}

export async function createLuna(input: { key?: unknown; name?: unknown; email: string; marketingConsent?: unknown; birthDate?: unknown; picks?: unknown; card?: unknown }, attribution: Attribution | null, geo: string | null, test = false) {
  const name = cleanName(input.name);
  if (!name) throw new Error("Me conta o seu nome.");
  const birthDate = adultBirthDate(input.birthDate);
  const picks = Array.isArray(input.picks) ? [...new Set(input.picks.map(Number))] : [];
  if (picks.length !== 3 || picks.some((i) => !Number.isInteger(i) || i < 0 || i >= WORDS.length)) throw new Error("Escolha 3 planetas antes.");
  const card = Number(input.card);
  if (!Number.isInteger(card) || card < 0 || card >= CARDS.length) throw new Error("Escolha uma carta antes.");
  const record: LunaRecord = { kind: "luna", name, birthDate, picks, card, box: null, duo: null, ...(test ? { test: { luna: false, duo: false } } : {}) };
  // Mesmos nomes de campo do mapa: o painel lê nome, e-mail, aceite e idade daqui.
  const request = { kind: "luna", name, email: input.email, emailKey: emailKey(input.email), personKey: personKey(name, birthDate), marketingConsent: input.marketingConsent === true, recipientType: "self", birthDate, reportTier: "free" };
  // A chave vem do aparelho: se a internet cair no meio, tentar de novo devolve o mesmo 2027.
  const token = typeof input.key === "string" && /^[a-f0-9]{64}$/.test(input.key) ? input.key
    : Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
  const db = await database(), tokenHash = await digest(token);
  if (await db.prepare("SELECT 1 FROM guest_reports WHERE token_hash = ?").bind(tokenHash).first()) return { token, created: false };
  if (test) {
    // Mapa de teste: não conta no painel nem na regra de um por pessoa.
    await db.prepare("INSERT INTO guest_reports (token_hash, request_json, analysis_json, created_at, excluded_at) VALUES (?, ?, ?, ?, ?)")
      .bind(tokenHash, JSON.stringify({ ...request, marketingConsent: false }), JSON.stringify(record), Date.now(), Date.now()).run();
    return { token, created: true };
  }
  const result = await db.prepare(`INSERT INTO guest_reports (token_hash, request_json, analysis_json, attribution_json, geo, created_at) SELECT ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (${SAME_EMAIL}) AND NOT EXISTS (${SAME_PERSON})`)
    .bind(tokenHash, JSON.stringify(request), JSON.stringify(record), Object.values(attribution ?? {}).some((v) => v !== undefined) ? JSON.stringify(attribution) : null, geo, Date.now(), emailKey(input.email), input.email, personKey(name, birthDate), birthDate, name.toLowerCase()).run();
  if (!result.meta?.changes) throw new Error((await emailUsed(input.email)) ? EMAIL_USED : PERSON_USED);
  return { token, created: true };
}

const waitingPix = (order?: { items: string; amount_cents?: number | null }) => (order ? { items: parseItems(order.items), amount: (order.amount_cents ?? 0) / 100 } : null);

export async function getLuna(token: unknown) {
  const { row, orders, tokenHash } = await reportRow(token);
  const record = JSON.parse(row.analysis_json) as LunaRecord;
  if (record.kind !== "luna") throw new Error("Este link é de um mapa. Abra em meuastroia.com.br/mapa.");
  const owned = new Set<ProductId>();
  for (const order of orders) if (order.status === "approved") parseItems(order.items).forEach((item) => owned.add(item));
  if (record.test?.luna) owned.add("luna");
  if (record.test?.duo) owned.add("duo");
  const luna = owned.has("luna"), duo = luna && owned.has("duo");
  return { record, tokenHash, email: String(JSON.parse(row.request_json).email ?? ""), owned: { luna, duo }, pendingOrderIds: orders.filter((o) => isOpenStatus(o.status)).map((o) => o.order_id).slice(0, 3),
    // Pix gerado e ainda não pago (vale 24 horas): quem volta ao site continua dele.
    waiting: waitingPix(orders.find((o) => o.status === "pending" && o.provider_status === "pending" && o.checkout_url === "direct" && Date.now() - o.created_at < 24 * 3600000 && parseItems(o.items).every((id) => (id === "luna" || id === "duo") && !owned.has(id)))) };
}

/** O que o navegador recebe: textos pagos só entram aqui com o pagamento aprovado. */
export function publicLuna({ record, owned, email, waiting }: Awaited<ReturnType<typeof getLuna>>) {
  return {
    ...lunaFree(record), owned, email, waiting,
    prices: { luna: productPrice("luna"), duo: productPrice("duo") },
    full: owned.luna ? lunaFull(record) : null,
    duo: owned.duo && record.duo ? { name: record.duo.name, mate: record.duo.mate, sign: signOf(record.duo.birthDate), view: duoReady(record.duo) ? lunaDuo(record, record.duo) : null, left: Math.max(0, DUO_SAVES - record.duo.saves) } : null,
  };
}

async function store(tokenHash: string, before: LunaRecord, after: LunaRecord) {
  // Só grava se nada mudou no meio do caminho (dois toques ao mesmo tempo).
  const result = await (await database()).prepare("UPDATE guest_reports SET analysis_json = ? WHERE token_hash = ? AND analysis_json = ?")
    .bind(JSON.stringify(after), tokenHash, JSON.stringify(before)).run();
  return (result.meta?.changes ?? 0) > 0;
}

/** Abre sem pagar. Só mapa nascido no modo teste: um mapa de cliente nunca passa por aqui. */
export async function openForTest(token: unknown, items: unknown) {
  const { record, tokenHash } = await getLuna(token);
  if (!record.test) throw new Error("Este mapa não é de teste.");
  const wanted = Array.isArray(items) ? items : [];
  await store(tokenHash, record, { ...record, test: { luna: record.test.luna || wanted.includes("luna"), duo: record.test.duo || wanted.includes("duo") } });
}

/** Escolhe a caixa grátis. Vale a primeira: as outras são do completo. */
export async function chooseBox(token: unknown, value: unknown) {
  const { record, tokenHash } = await getLuna(token);
  const box = Number(value);
  if (!Number.isInteger(box) || box < 0 || box >= BOX_COUNT) throw new Error("Escolha uma das caixas.");
  if (record.box === null) await store(tokenHash, record, { ...record, box });
}

export async function saveDuo(token: unknown, input: { name?: unknown; birthDate?: unknown; mate?: unknown; picks?: unknown; card?: unknown; phase?: unknown }) {
  const { record, tokenHash, owned } = await getLuna(token);
  if (!owned.duo) throw new Error("Nós dois ainda não está liberado.");
  const old = record.duo;
  // Quem comprou antes das cartas já tem a pessoa salva: só completa as escolhas.
  const person = input.birthDate === undefined && old ? { name: old.name, birthDate: old.birthDate, mate: old.mate }
    : { name: cleanName(input.name), birthDate: adultBirthDate(input.birthDate), mate: input.mate === "o" ? "o" as const : "a" as const };
  const same = old?.name === person.name && old?.birthDate === person.birthDate;
  if (!same && old && old.saves >= DUO_SAVES) throw new Error("Você já usou as trocas deste Nós dois.");
  let choice = { picks: old?.picks, card: old?.card, phase: old?.phase };
  // Mesma pessoa com tudo escolhido: as cartas não mudam.
  if (!same || !old || !duoReady(old)) {
    const picks = Array.isArray(input.picks) ? [...new Set(input.picks.map(Number))] : [];
    const card = Number(input.card ?? -1), phase = Number(input.phase ?? -1);
    if (picks.length !== 3 || picks.some((i) => !Number.isInteger(i) || i < 0 || i >= WORDS.length)) throw new Error("Escolha 3 planetas antes.");
    if (!Number.isInteger(phase) || phase < 0 || phase > 3) throw new Error("Escolha o momento de vocês.");
    if (!Number.isInteger(card) || card < 0 || card >= PAIRCARDS.length) throw new Error("Escolha uma carta antes.");
    choice = { picks, card, phase };
  }
  const duo = { ...person, ...choice, saves: old ? old.saves + (same ? 0 : 1) : 0 };
  if (!(await store(tokenHash, record, { ...record, duo }))) throw new Error("Não consegui salvar. Tente de novo.");
}
