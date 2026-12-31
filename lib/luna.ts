// Luna · "Seu 2027": cálculo do céu e textos pagos. Só no servidor.
import { AREA, CARDS, DEEP, MER, MOON, PAR, SIG, VEN, WORDS } from "./luna-data";
import { BOND, DATES, LOVE, PAIRCARDS, PHASE, PLEASE, SEEN, SEND, WEEK, XRAY } from "./luna-duo";
import { ANSWER, BOX_MORE, MONTH_MORE, SIGNAL } from "./luna-more";
import { COUPLE_IDEAS, FLIP, JUPITER_IN, MARS_IN, MONTH_THEME, MONTH_THEME_2, MOON_IN, PAIR_ALT, PHASE_ALT, PLEASE_ALT, SEEN_ALT, VENUS_IN, WEEK_ALT, WORD_DEEP, XRAY_TIPS } from "./luna-pool";
import { COUPLE_DAY, THEME_DAY, THEME_MORE, THEME_TIP, WORD_MORE } from "./luna-theme";
import { CHART } from "./luna-chart";
import { CHAPTER as CHAPTER_1, PEAK, type Chapter } from "./luna-chapter";
import { CHAPTER_2 } from "./luna-chapter-more";
import { BOX_AREA, BOX_SIGN, BOX_THEME, WORD_LINE } from "./luna-boxes";
import { AREA_MORE, MEET, NEST, PLANET, RULERS, RULER_LINE, SPARK, VAR } from "./luna-person";
import { meetings, natalSky, touch, type Meet, type Sky } from "./luna-sky";

export type LunaPerson = { name: string; birthDate: string; picks: number[]; card: number };
export type LunaDuo = { name: string; birthDate: string; saves: number; mate: "o" | "a"; /** O que a pessoa escolheu sobre o par: 3 palavras, carta e momento. */ picks?: number[]; card?: number; phase?: number };
export type LunaRecord = LunaPerson & { kind: "luna"; box: number | null; duo: LunaDuo | null; /** Só em mapa feito com o passe de teste do dono. */ test?: { luna: boolean; duo: boolean } };

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
/** As 10 caixas (novas sempre no fim: a escolhida fica gravada pelo número): nome, casa solar e a frase que aparece ao raspar. */
const BOXES: Array<[string, number, string]> = [
  ["Amor", 6, "é quando o amor fica mais em foco"],
  ["Dinheiro", 1, "é quando o dinheiro pede mais atenção"],
  ["Carreira", 9, "é quando o seu trabalho mais aparece"],
  ["Projetos", 0, "é o melhor mês para começar algo seu"],
  ["Família", 3, "é quando a casa e a família chamam"],
  ["Virada", 7, "é quando algo pede um ponto final"],
  ["Bem-estar", 5, "é o melhor mês para cuidar de você"],
  ["Viagens", 8, "é quando o mundo te chama para sair"],
  ["Estudos", 2, "é quando a sua cabeça mais aprende"],
  ["Sorte", 4, "é quando a vida fica mais leve para você"],
];
/** "o mês do dinheiro": o tema com o artigo certo, para títulos e oferta. */
const BOX_OF = ["do amor", "do dinheiro", "da carreira", "dos projetos", "da família", "da virada", "do bem-estar", "das viagens", "dos estudos", "da sorte"];
export const BOX_COUNT = BOXES.length;
export const BOX_NAMES = BOXES.map((box) => box[0]);

const esc = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const DAY = 86400000;

/** Signo do Sol (0 = Áries) num instante, pela longitude solar aparente (aprox. 0,01°). */
function sunSign(time: number) {
  const n = time / DAY - 10957.5, rad = Math.PI / 180;
  const g = (357.528 + 0.9856003 * n) * rad;
  const longitude = (((280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360) + 360) % 360;
  return Math.floor(longitude / 30);
}
/** Signo do Sol numa data e hora de Brasília (UTC-3). */
function signAt(year: number, month: number, day: number, hour: number) {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  date.setUTCHours(hour + 3);
  return sunSign(date.getTime());
}
const DAYS = Array.from({ length: 365 }, (_, i) => {
  const date = new Date(Date.UTC(2027, 0, 1 + i));
  return [date.getUTCMonth(), date.getUTCDate(), signAt(2027, date.getUTCMonth(), date.getUTCDate(), 12)];
});
function mostCommon(values: number[]) {
  const count = new Map<number, number>();
  values.forEach((v) => count.set(v, (count.get(v) ?? 0) + 1));
  return [...count].sort((a, b) => b[1] - a[1])[0][0];
}
/** Período de 2027 em que o Sol passa pelo signo. */
function span(sign: number) {
  const start = DAYS.findIndex((d) => d[2] === sign);
  let end = start;
  while (DAYS[end + 1]?.[2] === sign) end++;
  const range = DAYS.slice(start, end + 1);
  return { month: mostCommon(range.map((d) => d[0])), from: range[0], to: range[range.length - 1] };
}
const dm = (d: number[]) => `${d[1]}/${d[0] + 1}`;
const between = (from: number[], to: number[]) => `${dm(from)} a ${dm(to)}`;
function venusIn(sign: number) {
  const day = (d: number[]) => Date.UTC(2027, d[0], d[1]);
  const windows = VEN.map((v, i) => [v, VEN[i + 1] ?? [11, 31]]).filter(([v]) => v[2] === sign);
  windows.sort((a, b) => day(b[1]) - day(b[0]) - (day(a[1]) - day(a[0])));
  return between(windows[0][0], windows[0][1]);
}
const monthSign = (month: number) => mostCommon(DAYS.filter((d) => d[0] === month).map((d) => d[2]));

/** Data válida e pessoa maior de 18 anos (horário de Brasília). Devolve AAAA-MM-DD. */
export function adultBirthDate(value: unknown) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? ""));
  if (!match) throw new Error("Confira o dia, o mês e o ano.");
  const [year, month, day] = [Number(match[1]), Number(match[2]) - 1, Number(match[3])];
  const date = new Date(Date.UTC(year, month, day));
  if (year < 1910 || date.getUTCMonth() !== month || date.getUTCDate() !== day || date.getTime() > Date.now()) throw new Error("Confira o dia, o mês e o ano.");
  if (Date.UTC(year + 18, month, day) > Date.now() - 3 * 3600000) throw new Error("Por enquanto, só para maiores de 18 anos.");
  return match[0];
}
const parts = (birthDate: string) => { const [y, m, d] = birthDate.split("-").map(Number); return [y, m - 1, d] as const; };
export const signOf = (birthDate: string) => { const [y, m, d] = parts(birthDate); return signAt(y, m, d, 12); };
/** Nasceu no dia em que o Sol troca de signo: [signo antes, signo depois]. */
function cuspOf(birthDate: string) {
  const [y, m, d] = parts(birthDate);
  const a = signAt(y, m, d, 0), b = signAt(y, m, d, 24);
  return a === b ? null : [a, b];
}

/** Planetas do nascimento que contam em cada caixa (o primeiro pesa mais). */
const POINTS = [[3, 1], [3, 5], [4, 0], [4, 2], [1, 3], [4, 1], [1, 0], [5, 2], [2, 0], [5, 3]];
const PASS = ["o Sol", "Vênus", "Marte", "Júpiter"];
const lower = (text: string) => text[0].toLowerCase() + text.slice(1);
const upper = (text: string) => text[0].toUpperCase() + text.slice(1);
/** "a sua Vênus", "o seu Marte" */
const own = (p: number) => `${PLANET[p][1]} ${PLANET[p][0]}`;
const inSign = (sky: Sky, p: number) => `${SIG[sky.sign[p]][0]}${p === 1 && sky.moonMaybe ? " (sem a hora do nascimento, é o mais provável)" : ""}`;
/** Sorteio fixo da pessoa: o mesmo nascimento, palavras e carta dão sempre os mesmos textos. */
const seedOf = (record: LunaPerson) => `${record.birthDate}|${record.picks.join()}|${record.card}`;
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}
/** Tira um texto do estoque sem repetir nenhuma frase que a pessoa já recebeu. */
function drawer(seed: string) {
  const used = new Set<string>();
  const phrases = (text: string) => text.toLowerCase().split(/(?<=[.!?]) /).map((x) => x.replace(/\.$/, ""));
  return (pool: string[], slot: string) => {
    const start = hash(`${seed}|${slot}`) % pool.length;
    const order = pool.map((_, i) => pool[(start + i) % pool.length]);
    const text = order.find((x) => !phrases(x).some((p) => used.has(p))) ?? order[0];
    phrases(text).forEach((p) => used.add(p));
    return text;
  };
}
/** Ordem própria da pessoa para 10 itens: cada caixa recebe um diferente. */
const shuffled = (seed: string, slot: string, index: number) => (hash(`${seed}|${slot}`) + index * [1, 3, 7, 9][hash(`${slot}|${seed}`) % 4]) % 10;
/** Fato do céu (data e planeta), sem frase pronta. */
function skyText(x: Meet, of = "") {
  const verb = x.angle === 0 ? "encontra" : x.angle === 180 ? "fica de frente para" : x.angle === 120 ? "favorece" : "dá uma força para";
  return `${upper(PASS[x.who])} ${verb} ${of ? `${PLANET[x.natal][1][0]} ${PLANET[x.natal][0]} de ${of}` : own(x.natal)}${x.natal === 1 ? " (dia aproximado)" : ""}`;
}
/** Junta as datas do mesmo encontro, para a linha não se repetir. */
function skyList(list: Meet[], text: (x: Meet) => string = (x) => skyText(x)) {
  const groups = new Map<string, string[]>();
  list.forEach((x) => { const key = text(x); groups.set(key, [...(groups.get(key) ?? []), `${x.day}/${x.month + 1}`]); });
  return [...groups].map(([key, days]) => `<p class="dsky"><b>${days.join(", ").replace(/, ([^,]*)$/, " e $1")}:</b> ${key}.</p>`).join("");
}
const byDate = (a: Meet, b: Meet) => a.month - b.month || a.day - b.day;

/** O ano de uma caixa: força de cada mês (0 a 100), o melhor mês e o motivo, pelo céu de 2027 sobre o céu do nascimento. */
function yearOf(sky: Sky, s: number, index: number, taken: number[]) {
  const z = (s + BOXES[index][1]) % 12, [first, second] = POINTS[index];
  const raw = Array<number>(12).fill(0), inside = Array<number>(12).fill(0);
  DAYS.forEach((d) => {
    const x = Math.abs(d[2] - z);
    raw[d[0]] += [4, 0.3, 1, 0.5, 1.4, 0.3, 1][Math.min(x, 12 - x)];
    if (!x) inside[d[0]]++;
  });
  const strongest = touch(sky, first), helper = touch(sky, second);
  raw.forEach((_, m) => { raw[m] += strongest[m] + helper[m] * 0.4; });
  const meets = meetings(sky, [first]).filter((x) => x.who < 3 || x.angle === 0);
  const why = (m: number) => meets.filter((x) => x.month === m).sort((a, b) => b.power - a.power)[0];
  const strong = Array.from({ length: 12 }, (_, m) => m).filter((m) => inside[m] > 9 || why(m)).sort((a, b) => raw[b] - raw[a]);
  // Entre os meses fortes, prefere um que ainda não foi destaque em outra caixa.
  const best = strong.find((m) => !taken.includes(m) && raw[m] >= raw[strong[0]] * 0.6) ?? strong.find((m) => taken.filter((x) => x === m).length < 2) ?? strong[0];
  const top = Math.max(...raw);
  const bars = raw.map((v, m) => (m === best ? 100 : Math.min(90, Math.round((v / top) * 100))));
  const hit = why(best), reasons: string[] = [];
  if (hit) reasons.push(`${upper(PASS[hit.who])} ${hit.angle === 0 ? hit.natal === 1 ? "passa perto do ponto em que estava" : "passa pelo mesmo ponto em que estava" : hit.angle === 180 ? "fica bem de frente para o ponto em que estava" : "forma um ângulo favorável com o ponto em que estava"} ${own(hit.natal)} no dia em que você nasceu, em ${SIG[sky.sign[hit.natal]][0]}.`);
  if (inside[best] > 9) reasons.push(`${hit ? "E o" : "O"} Sol passa por ${SIG[z][0]}, que para ${SIG[s][0]} acende ${BOX_AREA[index]}.`);
  return { z, best, bars, why: reasons.join(" ") };
}
/** As 10 caixas juntas, sempre na mesma ordem, para o mês da caixa grátis ser o mesmo depois da compra. */
function yearsOf(sky: Sky, s: number) {
  const taken: number[] = [];
  return BOXES.map((_, i) => { const year = yearOf(sky, s, i, taken); taken.push(year.best); return year; });
}
/** Leitura pessoal da caixa: signo, planeta do nascimento, uma das palavras escolhidas, o sinal e a pergunta. */
/** A frase curta de cada mês do gráfico, pela força. O mês mais forte fica de fora (nulo): o texto dele é do completo. */
function notesOf(seed: number | string, index: number, bars: number[], best: number) {
  const chart = CHART[index], notes = Array<string | null>(12).fill(null);
  const order = bars.map((_, m) => m).filter((m) => m !== best).sort((a, b) => bars[b] - bars[a] || a - b);
  ([[chart.high, order.slice(0, 3)], [chart.mid, order.slice(3, 7)], [chart.low, order.slice(7)]] as Array<[string[], number[]]>).forEach(([pool, months]) => {
    const mix = [...pool].sort((a, b) => hash(`${seed}|bar${index}|${a}`) - hash(`${seed}|bar${index}|${b}`));
    months.forEach((m, k) => { notes[m] = mix[k]; });
  });
  return { notes, second: order[0] };
}
function boxReading(record: LunaPerson, index: number, sky = natalSky(record.birthDate), years = yearsOf(sky, signOf(record.birthDate))) {
  const theme = BOX_THEME[index], year = years[index], seed = seedOf(record), v = VAR[index], more = BOX_MORE[index];
  const one = <T,>(pool: T[], slot: string) => pool[hash(`${seed}|${slot}${index}`) % pool.length];
  const ruler = one(RULERS[index], "ruler"), side = one([1, 4, 5].filter((p) => p !== ruler), "side");
  // A mesma palavra volta em outras caixas, sempre com outra frase.
  const turn = (index + record.card) % record.picks.length, pick = record.picks[turn];
  const before = Array.from({ length: index }, (_, i) => (i + record.card) % record.picks.length).filter((x) => x === turn).length;
  const lines = [WORD_LINE[pick], ...WORD_MORE[pick]];
  const line = lines[(hash(`${seed}|word${pick}`) + before) % lines.length].replaceAll("{t}", theme).replaceAll("{T}", upper(theme));
  const ask = (kind: string, options: Array<[string, string]>) => `<div class="qa" data-q="${kind}" data-o="${esc(JSON.stringify(options))}"></div>`;
  // Grátis: a frase certeira. O motivo do mês forte e o resto do retrato vêm no completo.
  const intro = `<h3>${upper(own(ruler))} em ${SIG[sky.sign[ruler]][0]}</h3><p class="lead">${RULER_LINE[index][sky.sign[ruler]]}</p>${ruler === 1 && sky.moonMaybe ? "<small>A Lua trocou de signo no dia em que você nasceu. Sem a hora, esse é o mais provável.</small>" : ""}`;
  const chart = notesOf(seed, index, year.bars, year.best), month = MONTHS[year.best];
  // O mês mais forte abre o maior texto do gráfico.
  const peak = `<b class="pkt">${month}, o seu mês mais forte ${BOX_OF[index]}</b><span class="dsky"><b>Por que ${month.toLowerCase()}:</b> ${year.why}</span><span><b>O que muda em você:</b> ${one(CHART[index].now, "now")}</span><span><b>Como usar:</b> ${one(CHART[index].use, "use")}</span><span class="dsky"><b>Depois dele:</b> ${MONTHS[chart.second].toLowerCase()} vem em segundo, com força ${year.bars[chart.second]} de 100.</span>`;
  return {
    bars: year.bars, best: year.best, notes: chart.notes, peak, intro, side: SIG[sky.sign[side]][0],
    html: `${intro}<h3>O seu lado ${SIG[sky.sign[side]][0]}, que vem ${side === 1 ? "da" : "do"} ${PLANET[side][0]}</h3><p>${BOX_SIGN[index][sky.sign[side]]}</p><h3>${WORDS[pick][0]}, a palavra que você estourou</h3><p>${line}</p><h3>O sinal de que começou</h3><p>${one([...v.cue, ...more.cue], "cue")}</p>${ask("sig", SIGNAL[shuffled(seed, "sig", index)])}<div class="ask"><p><b>A Luna quer saber:</b> ${one([...v.ask, ...more.ask], "ask")}</p>${ask("ask", ANSWER[shuffled(seed, "ans", index)])}</div>`,
  };
}

/** Cartões que viram. O título também muda a cada caixa e a cada mês. */
const doAvoid = (label: string[], yes: string, no: string) => `<div class="yn"><p><b>${label[0]}</b><br>${yes}</p><p><b>${label[1]}</b><br>${no}</p></div>`;

/** As duas partes dos textos do capítulo, juntas. */
const CHAPTER: Chapter[] = CHAPTER_1.map((one, i) => {
  const two = CHAPTER_2[i];
  return { start: [...one.start, ...two.start], grow: [...one.grow, ...two.grow], reap: [...one.reap, ...two.reap], calm: [...one.calm, ...two.calm], weeks: one.weeks.map((pool, k) => [...pool, ...two.weeks[k]]), days: [...one.days, ...two.days] };
});

/** Começo de uma frase paga, cortada bem antes da resposta. */
const taste = (text: string) => { const words = text.split(" "); return `${words.slice(0, Math.min(4, Math.max(2, Math.floor(words.length / 2)))).join(" ").replace(/[,.:;]$/, "")}...`; };

/** Pessoas inventadas, só para a amostra da tela de compra. O sorteio delas não muda, então fica guardado. */
const SAMPLES: LunaPerson[] = [{ birthDate: "1987-11-03", picks: [2, 5, 7], card: 6 }, { birthDate: "1994-02-20", picks: [0, 3, 6], card: 1 }].map((x) => ({ kind: "luna", name: "Exemplo", box: null, duo: null, ...x }) as LunaRecord);
const samples = new Map<number, ReturnType<typeof boxesOf>["boxes"]>();
/** Um pedaço real do capítulo pago, de outra data de nascimento e sem nenhuma frase do resultado da própria pessoa. */
function sampleOf(index: number, own: { weeks: string[][]; tasks: string[] }) {
  const mine = new Set([...own.weeks.map((x) => x[1]), ...own.tasks]);
  for (let k = 0; k < SAMPLES.length; k++) {
    if (!samples.has(k)) samples.set(k, boxesOf(SAMPLES[k]).boxes);
    const peek = samples.get(k)![index].peek, weeks = peek.weeks.filter((x) => !mine.has(x[1])).slice(0, 2), tasks = peek.tasks.filter((x) => !mine.has(x)).slice(0, 3);
    if (weeks.length === 2 && tasks.length === 3) return { month: peek.month, days: peek.days, weeks, tasks };
  }
  return null;
}

/** O que ainda está fechado no tema grátis: números reais e começos de frase. Só isso vai para o navegador. */
function hookOf(record: LunaRecord, index: number) {
  const box = boxesOf(record).boxes[index], best = MONTHS.indexOf(box.month);
  return {
    days: box.keyDays.length, here: box.keyDays.filter((m) => m === best).length, sample: sampleOf(index, box.peek),
    more: THEME_MORE[index].map(([title], k) => [title, taste(box.more[k])]),
  };
}

/** Parte grátis: signo, virada e só o nome do mês da caixa escolhida. */
export function lunaFree(record: LunaRecord) {
  const sign = signOf(record.birthDate);
  const box = record.box === null ? null : BOXES[record.box];
  const read = record.box === null ? null : boxReading(record, record.box);
  return {
    name: record.name, sign, cusp: cuspOf(record.birthDate), picks: record.picks, card: record.card,
    box: record.box, boxMonth: read ? MONTHS[read.best] : null, boxText: box ? box[2] : null,
    // Os outros meses vêm abertos, com uma frase curta. O texto do mês mais forte (peak) nunca sai daqui.
    boxRead: read && { bars: read.bars, notes: read.notes, html: read.intro },
    hook: record.box === null ? null : hookOf(record, record.box),
    shut: record.box === null ? [] : THEME_MORE[record.box].map((x) => x[0]),
    moons: MOON.length,
  };
}

/** As 10 caixas completas, com o sorteio de textos que segue para os meses. */
function boxesOf(record: LunaPerson) {
  const s = signOf(record.birthDate), sky = natalSky(record.birthDate);
  const seed = seedOf(record), draw = drawer(seed);
  // Cada encontro aparece numa caixa só, para as listas não se repetirem.
  const used = new Set<string>(), idOf = (x: Meet) => `${x.who}${x.natal}${x.month}-${x.day}`;
  const years = yearsOf(sky, s);
  const boxes = BOXES.map(([name, house, text], i) => {
    const z = (s + house) % 12, when = span(z), read = boxReading(record, i, sky, years), v = VAR[i], more = BOX_MORE[i];
    const touches = meetings(sky, POINTS[i]);
    const strong = touches.filter((x) => !used.has(idOf(x))).sort((a, b) => b.power * (b.natal === POINTS[i][0] ? 1.5 : 1) - a.power * (a.natal === POINTS[i][0] ? 1.5 : 1)).slice(0, 4);
    strong.forEach((x) => used.add(idOf(x)));
    const top = strong[0], chapter = CHAPTER[i];
    const extra = THEME_MORE[i].map(([, options], k) => draw([...options, ...(k ? more.two : more.one)], `more${i}-${k}`));
    // Os 3 meses mais fortes em ordem de calendário: começar, crescer e colher. O mais baixo é o de ir com calma.
    const rank = read.bars.map((_, m) => m).sort((a, b) => read.bars[b] - read.bars[a] || a - b);
    const peaks = rank.slice(0, 3).sort((a, b) => a - b), calm = rank[11], best = MONTHS[read.best].toLowerCase(), last = new Date(Date.UTC(2027, read.best + 1, 0)).getUTCDate();
    const roles: Array<[string, string[]]> = [[PEAK[i][0], chapter.start], [PEAK[i][1], chapter.grow], [PEAK[i][2], chapter.reap]];
    // O dia que mais pesa em cada mês forte, sem repetir os que já estão na lista.
    const skyOf = (m: number) => { const x = touches.filter((t) => t.month === m && !strong.includes(t)).sort((a, b) => b.power - a.power)[0]; return x ? ` <span class="dsky">Dia ${x.day}: ${skyText(x).replace(/^O /, "o ")}.</span>` : ""; };
    const path = `<h3>Os 3 meses fortes ${BOX_OF[i]}</h3><div class="pk">${peaks.map((m, k) => `<p><b>${MONTHS[m]}, ${roles[k][0]}</b>${draw(roles[k][1], `peak${i}-${k}`)}${skyOf(m)}</p>`).join("")}</div><h3>${MONTHS[calm]}, o mês de ir com calma</h3><p>${draw(chapter.calm, `calm${i}`)}</p>`;
    const weeks = chapter.weeks.map((pool, k) => [`${k * 7 + 1} a ${k < 3 ? k * 7 + 7 : last}/${read.best + 1}`, draw(pool, `week${i}-${k}`)]);
    const plan = `<h3>O seu plano para ${best}</h3><ol class="pl4">${weeks.map(([when4, text4]) => `<li><b>${when4}</b><span>${text4}</span></li>`).join("")}</ol>`;
    const days = chapter.days.map((text) => [hash(`${seed}|day${i}|${text}`), text] as const).sort((a, b) => a[0] - b[0]).slice(0, 7).map((x) => x[1]);
    const challenge = `<h3>Desafio de 7 dias ${BOX_OF[i]}</h3><p class="dn"></p><div class="wk ds">${days.map((text, k) => `<button type="button" data-d="${k}"><b>${k + 1}</b><span>${text}</span></button>`).join("")}</div>`;
    return {
      peek: { month: MONTHS[read.best], days: [...strong].sort(byDate).slice(0, 3).map((x) => [`${x.day}/${x.month + 1}`, skyText(x)]), weeks, tasks: days },
      side: read.side, more: extra, keyDays: [...new Map(strong.map((x) => [`${x.day}/${x.month}`, x.month])).values()],
      name, text, month: MONTHS[read.best], read: { bars: read.bars, notes: read.notes, peak: read.peak, html: read.html },
      // Dias da pessoa em cada mês, para o gráfico.
      dates: MONTHS.map((_, m) => [...new Set(touches.filter((x) => x.month === m).map((x) => x.day))].sort((a, b) => a - b)),
      html: `<h3>Os seus dias em 2027</h3>${skyList([...strong].sort(byDate))}${top ? `<p class="ask"><b>Marque ${top.day}/${top.month + 1}:</b> ${draw([...THEME_DAY[i], ...more.day], `day${i}`)}.</p>` : ""}<p class="dsky">O Sol passa por essa área de <b>${between(when.from, when.to)}</b>.${i === 0 ? ` Vênus passa por ali de <b>${venusIn(z)}</b>.` : ""}</p><h3>O que acontece</h3><p>${draw([...v.what, ...more.what], `what${i}`)}</p>${THEME_MORE[i].map(([title], k) => `<h3>${title}</h3><p>${extra[k]}</p>`).join("")}${path}${plan}${doAvoid(FLIP[i], draw([...v.yes, ...more.yes], `yes${i}`), draw([...v.no, ...more.no], `no${i}`))}${challenge}`,
    };
  });
  return { s, sky, seed, draw, years, boxes };
}

/** Parte paga: só chamar quando o pagamento estiver confirmado. */
export function lunaFull(record: LunaPerson) {
  const { s, sky, seed, draw, years, boxes } = boxesOf(record);
  const area = (z: number) => AREA[(z - s + 12) % 12];
  const rankOf = (i: number, m: number) => years[i].bars.filter((v, k) => v > years[i].bars[m] || (v === years[i].bars[m] && k < m)).length;

  const all = meetings(sky, [0, 1, 2, 3, 4, 5]);
  const months = MONTHS.map((label, i) => {
    const stars = boxes.map((b, k) => (b.month === label ? k : -1)).filter((k) => k >= 0);
    const house = (monthSign(i) - s + 12) % 12, base = AREA[house], old = AREA_MORE[house], more = MONTH_MORE[house];
    // Os 2 temas do mês: o que está no auge (ou um da vez) e outro, conforme a força dele no mês.
    const t1 = stars[0] ?? shuffled(seed, "theme", i), t2 = [5, 6].map((k) => shuffled(seed, "theme", i + k)).find((k) => k !== t1)!;
    const mine = all.filter((x) => x.month === i).sort((x, y) => y.power - x.power).slice(0, 5), top = mine[0];
    const events: Array<[number, string]> = [
      ...MOON.filter((x) => x[0] === i).map((x): [number, string] => [x[1], `Lua ${x[2] ? "cheia" : "nova"} em ${SIG[x[3]][0]}, na área d${area(x[3])[0]}`]),
      ...VEN.filter((x, k) => x[0] === i && k > 0).map((x): [number, string] => [x[1], `Vênus entra em ${SIG[x[2]][0]}, na área d${area(x[2])[0]}`]),
      ...MER.filter((x) => x[0] === i).map((x): [number, string] => [x[1], x[2]]),
      ...(i === 6 ? [[26, `Júpiter entra em Virgem, na área d${area(5)[0]}`] as [number, string]] : []),
    ].sort((x, y) => x[0] - y[0]);
    return {
      theme: base[1],
      html: `<h2>${label}: ${base[1].toLowerCase()}</h2>${stars.length ? `<p class="ask dsky"><b>O auge do ano em:</b> ${stars.map((k) => BOXES[k][0]).join(" e ")}.</p>` : ""}<p>${draw([base[2], old[0], old[1], ...more.what], `m-what${i}`)}</p><h3>${BOXES[t1][0]}</h3><p>${draw([...MONTH_THEME[t1], ...MONTH_THEME_2[t1], ...(t1 === 1 ? [base[4], old[4], old[5]] : [])], `m-theme${i}`)}</p><h3>${BOXES[t2][0]}</h3><p>${upper(draw([THEME_TIP[t2][rankOf(t2, i)]], `m-tip${i}`))} ${draw([...MONTH_THEME[t2], ...MONTH_THEME_2[t2]], `m-second${i}`)}</p>${doAvoid(FLIP[10 + i], draw([base[5], old[6], old[7], ...more.yes], `m-yes${i}`), draw([base[6], old[8], old[9], ...more.no], `m-no${i}`))}${top ? `<h3>Os seus dias</h3>${skyList(mine.sort(byDate))}<p class="ask"><b>Marque ${top.day}/${i + 1}:</b> ${draw([...MEET[top.who][top.natal], ...[t1, t2].flatMap((k) => [...THEME_DAY[k], ...BOX_MORE[k].day])], `m-day${i}`)}.</p>` : ""}<h3>O céu do mês</h3><ul class="dsky">${events.map((e) => `<li><b>${e[0]}/${i + 1}</b><span>${e[1]}</span></li>`).join("")}</ul>`,
    };
  });

  const card = CARDS[record.card];
  const jup = all.filter((x) => x.who === 3).sort((a, b) => b.power - a.power).slice(0, 5).sort(byDate);
  const grow = (house: number) => draw([AREA[house][2], AREA_MORE[house][0], AREA_MORE[house][1], ...MONTH_MORE[house].what].filter((x) => !/mês|ano-novo/i.test(x)), `grow${house}`);
  const self = [
    `<h2>O céu do seu nascimento</h2><p class="dsky">${[0, 1, 2, 3, 4, 5].map((p) => `<b>${PLANET[p][0]}</b> em ${p ? inSign(sky, p) : SIG[s][0]}`).join(", ")}.</p>${[["Por dentro", MOON_IN[sky.sign[1]]], ["No amor", draw(VENUS_IN[sky.sign[3]], "venus")], ["Na hora de agir", MARS_IN[sky.sign[4]]], ["Para crescer", JUPITER_IN[sky.sign[5]]]].map(([how, text]) => `<p><b>${how}, você</b> ${text}.</p>`).join("")}`,
    `<h2>${card[0]}</h2><p>${card[1]}</p><small>Carta sorteada é pergunta, não sentença.</small>`,
    ...record.picks.map((i) => `<h2>${WORDS[i][0]}</h2><p>${draw([WORDS[i][1], ...WORD_DEEP[i][0]], `w${i}`)}</p><h3>Sua força</h3><p>${draw([DEEP[i][0], ...WORD_DEEP[i][1]], `f${i}`)}</p><h3>O outro lado</h3><p>${draw([DEEP[i][1], DEEP[i][2], ...WORD_DEEP[i][2]], `o${i}`)}</p>`),
    `<h2>Onde 2027 cresce</h2>${jup.length ? `<h3>Quando Júpiter toca o seu céu</h3>${skyList(jup)}` : ""}<h3>Até 26/7: ${area(4)[0]}</h3><p>${grow((4 - s + 12) % 12)}</p><h3>Depois: ${area(5)[0]}</h3><p>${grow((5 - s + 12) % 12)}</p>`,
  ];
  return { boxes, months, self };
}

/** "Nós dois": as escolhas sobre a outra pessoa já foram feitas? (compras antigas só tinham a data) */
export const duoReady = (duo: LunaDuo) => duo.picks?.length === 3 && duo.card !== undefined && duo.phase !== undefined;

/** "Nós dois": tudo pela combinação dos signos solares, das 3 palavras, da carta e do momento do casal. */
export function lunaDuo(record: LunaPerson, duo: LunaDuo) {
  const s = signOf(record.birthDate), o = signOf(duo.birthDate);
  const distance = Math.min((o - s + 12) % 12, (s - o + 12) % 12);
  const mySky = natalSky(record.birthDate), theirSky = natalSky(duo.birthDate), me = mySky.sign, them = theirSky.sign;
  const apart = (a: number, b: number) => Math.min((a - b + 12) % 12, (b - a + 12) % 12);
  // química: Vênus de um com Marte do outro; futuro: Júpiter dos dois
  const heat = apart(me[4], them[3]), dream = apart(me[5], them[5]);
  const seed = `${seedOf(record)}|${duo.birthDate}|${duo.picks?.join()}|${duo.card}|${duo.phase}`, draw = drawer(seed);
  const pair = PAR[distance], picks = duo.picks ?? [], card = PAIRCARDS[duo.card ?? 0], phase = PHASE[duo.phase ?? 0];
  /** Texto da combinação: o de sempre ou a segunda opção. */
  const two = (text: string, at: number, alt: number) => draw([text, PAIR_ALT[at][alt]], `pair${alt}`);
  // Se os dois têm o mesmo signo, lê a outra pessoa por outro planeta, para o texto não sair igual.
  const loveBy = [3, 5, 4, 1].find((p) => them[p] !== me[1]) ?? 3, fightBy = [4, 1, 3, 5].find((p) => them[p] !== me[4]) ?? 4;
  const withPlanet = (p: number, sign: number) => `com ${PLANET[p][0]} em ${SIG[sign][0]}`;
  const n = duo.name ? esc(duo.name) : "essa pessoa", N = duo.name ? n : "Essa pessoa";
  const fill = (text: string) => text.replaceAll("{n}", n).replaceAll("{N}", N);
  // Quanto um signo do céu favorece os dois ao mesmo tempo (aspectos com o Sol de cada um).
  const score = (x: number) => [3, 0, 2, -1, 3, 0, -1][Math.min((x + 12) % 12, (12 - x) % 12)] ?? 0;
  const both = (z: number) => [0, 1, 3].reduce((sum, p) => sum + score(z - (p ? me[p] : s)) + score(z - (p ? them[p] : o)), 0);
  const best = Array.from({ length: 12 }, (_, z) => z).sort((a, b) => both(b) - both(a))[0];
  const when = span(best);

  const same = picks.filter((i) => record.picks.includes(i)).map((i) => WORDS[i][0]);
  const parts = [
    { title: "O jeito de amar", punch: me[3] === them[3] ? "Mesmo coração" : "Dois jeitos", html: `<h3>Você, ${withPlanet(1, me[1])}</h3><p>Você ${LOVE[me[1]][0]}</p><h3>${N}, ${withPlanet(loveBy, them[loveBy])}</h3><p>${N} ${LOVE[them[loveBy]][0]}</p><h3>O que conquista ${n}</h3><p>${LOVE[them[loveBy]][2]}</p><h3>O que conquista você</h3><p>${LOVE[me[1]][2]}</p>` },
    { title: "O que une vocês", punch: pair[0], html: `<p class="lead">${two(pair[1], distance, 0)}</p><h3>${phase[0]}</h3><p>${fill(draw([phase[1], ...PHASE_ALT[duo.phase ?? 0]], "phase"))}</p><h3>As duas Luas</h3><p>${two(NEST[apart(me[1], them[1])], apart(me[1], them[1]), 6)}</p><h3>Para onde vocês vão</h3><p>${two(BOND[dream][3], dream, 5)}</p>` },
    { title: "A química", punch: BOND[heat][0], html: `<p class="lead">${two(BOND[heat][1], heat, 3)}</p><h3>O seu Marte e a Vênus de ${n}</h3><p>${two(SPARK[heat], heat, 7)}</p><h3>No dia a dia e no dinheiro</h3><p>${two(BOND[distance][2], distance, 4)}</p>` },
    { title: "Onde pega", punch: "Respira antes", html: `<p class="lead">${two(pair[2], distance, 1)}</p><h3>Na briga</h3><p>Você, ${withPlanet(4, me[4])}, ${LOVE[me[4]][1]}</p><p>${N}, ${withPlanet(fightBy, them[fightBy])}, ${LOVE[them[fightBy]][1]}</p><h3>O que ${n} precisa ouvir</h3><p class="ask">“${LOVE[them[1]][3]}”</p><h3>O combinado da Luna</h3><p>${two(pair[3], distance, 2)}</p>` },
    { title: `O que você vê em ${n}`, punch: picks.map((i) => WORDS[i][0]).join(", "), html: `${picks.map((i) => `<h3>${WORDS[i][0]}</h3><p>${fill(draw([SEEN[i][0], SEEN_ALT[i][0]], `seen${i}`))}</p><p><b>Quando aperta:</b> ${fill(draw([SEEN[i][1], SEEN_ALT[i][1]], `tight${i}`))}</p>`).join("")}<p class="ask dsky"><b>Em comum com as suas palavras:</b> ${same.length ? same.join(" e ") : "nenhuma. Você se encanta pelo que é diferente"}.</p>` },
    { title: "A carta de vocês", punch: card[0], html: `<p class="lead">${card[1]}</p><h3>Façam juntos</h3><p>${card[2]}</p><small>Carta sorteada é pergunta para os dois, não sentença.</small>` },
  ];

  const xray = XRAY.map(({ name, by, text }, i) => {
    // Mercúrio, Vênus e Marte, Lua, Sol e Júpiter dos dois
    const level = by[[apart(me[2], them[2]), heat, apart(me[1], them[1]), distance, dream][i]];
    return { name, level, text: draw([text[level <= 2 ? 0 : level === 3 ? 1 : 2], ...XRAY_TIPS[i]], `xray${i}`) };
  });

  // Os 3 meses mais favoráveis e os 3 que pedem mais conversa; o resto é leve.
  const power = MONTHS.map((_, i) => {
    let total = 0, days = 0;
    DAYS.filter((d) => d[0] === i).forEach((d) => {
      const venus = VEN.filter((v) => v[0] < d[0] || (v[0] === d[0] && v[1] <= d[1])).pop();
      total += both(d[2]) + (venus ? both(venus[2]) * 0.6 : 0); days++;
    });
    return total / days;
  });
  const order = MONTHS.map((_, i) => i).sort((a, b) => power[b] - power[a] || a - b);
  const focusOf = (house: number) => (house === 0 ? "a própria vida" : AREA[house][0]);
  // O melhor dia do mês para cada um, pelo Sol, Vênus e Marte sobre a Lua, a Vênus e o Sol do nascimento.
  const days = [meetings(mySky, [0, 1, 3]), meetings(theirSky, [0, 1, 3])].map((list) => list.filter((x) => x.who < 3).sort((a, b) => b.power - a.power));
  const ideas = [...COUPLE_IDEAS, ...COUPLE_DAY.map((x) => `${upper(x)}.`), ...DATES.flat().map((x) => `${x}.`)];
  const months = MONTHS.map((label, i) => {
    const z = monthSign(i), mine = (z - s + 12) % 12, theirs = (z - o + 12) % 12, rank = order.indexOf(i);
    const level = rank < 3 ? 2 : rank > 8 ? 0 : 1;
    const focus = mine === theirs ? `O foco de vocês dois é o mesmo: <b>${focusOf(mine)}</b>.` : `<b>O foco para você:</b> ${focusOf(mine)}.<br><b>Para ${n}:</b> ${focusOf(theirs)}.`;
    const good = days.map((list, k) => skyList(list.filter((x) => x.month === i).slice(0, 2).sort(byDate), (x) => skyText(x, k ? n : ""))).join("");
    return {
      level, tag: ["Conversar", "Leve", "De vocês"][level],
      html: `<h2>${label} a dois</h2><p class="dsky">${focus}</p><h3>${["Para destravar a conversa", "Para manter leve", "Para celebrar"][level]}</h3><p>${draw([...ideas, AREA[mine][3], AREA_MORE[mine][2], AREA_MORE[mine][3]], `idea${i}`)}</p><h3>O que agrada ${n}</h3><p>${upper(draw([...PLEASE[theirs], ...PLEASE_ALT[theirs]], `please${i}`))}.</p>${good ? `<h3>Dias bons</h3>${good}` : ""}`,
    };
  });

  const nights = MOON.map((x) => ({ x, value: both(x[3]) })).sort((a, b) => b.value - a.value || a.x[0] - b.x[0]).slice(0, 5)
    .sort((a, b) => a.x[0] - b.x[0] || a.x[1] - b.x[1])
    .map(({ x }) => `<li><b>${x[1]}/${x[0] + 1}</b><span>Lua ${x[2] ? "cheia" : "nova"} em ${SIG[x[3]][0]}</span></li>`).join("");

  return {
    type: pair[0], signs: [s, o], phase: phase[0], words: picks.map((i) => WORDS[i][0]), parts, xray, months,
    dates: `<h2>Datas para marcar a dois</h2><p class="dsky">O melhor período é de <b>${between(when.from, when.to)}</b>, com o Sol em ${SIG[best][0]}.</p><ul class="dsky">${nights}</ul>`,
    ideas: Array.from({ length: 6 }, (_, i) => draw(ideas, `date${i}`).replace(/\.$/, "")),
    send: SEND[them[1]], week: WEEK.map((options, i) => draw([...options, ...WEEK_ALT[i]], `week${i}`)),
  };
}
