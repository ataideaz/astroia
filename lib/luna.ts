// Luna · "Seu 2027": cálculo do céu e textos pagos. Só no servidor.
import { AREA, CARDS, DEEP, MER, MOON, PAR, SIG, VEN, WORDS } from "./luna-data";
import { BOX_ASK, BOX_CUE, BOX_SIGN, BOX_THEME, WORD_LINE } from "./luna-boxes";

export type LunaPerson = { name: string; birthDate: string; picks: number[]; card: number };
export type LunaDuo = { name: string; birthDate: string; saves: number; mate: "o" | "a" };
export type LunaRecord = LunaPerson & { kind: "luna"; box: number | null; duo: LunaDuo | null; /** Só em mapa feito com o passe de teste do dono. */ test?: { luna: boolean; duo: boolean } };

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
/** As 6 caixas: nome, casa solar e a frase que aparece ao raspar. */
const BOXES: Array<[string, number, string]> = [
  ["Amor", 6, "é quando o amor fica mais em foco"],
  ["Dinheiro", 1, "é quando o dinheiro pede mais atenção"],
  ["Carreira", 9, "é quando o seu trabalho mais aparece"],
  ["Projetos", 0, "é o melhor mês para começar algo seu"],
  ["Família", 3, "é quando a casa e a família chamam"],
  ["Virada", 7, "é quando algo pede um ponto final"],
];
export const BOX_COUNT = BOXES.length;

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

/** Força de cada mês numa área: dias do Sol (peso maior) e de Vênus passando por ela. 0 a 100. */
function yearBars(sign: number) {
  const raw = Array<number>(12).fill(0);
  DAYS.forEach((d) => { if (d[2] === sign) raw[d[0]] += 3; });
  VEN.forEach((v, i) => {
    if (v[2] !== sign) return;
    const end = VEN[i + 1] ? Date.UTC(2027, VEN[i + 1][0], VEN[i + 1][1]) : Date.UTC(2028, 0, 1);
    for (let t = Date.UTC(2027, v[0], v[1]); t < end; t += DAY) raw[new Date(t).getUTCMonth()] += 1;
  });
  MOON.forEach((x) => { if (x[3] === sign) raw[x[0]] += 5; });
  const top = Math.max(...raw);
  return raw.map((v) => Math.round((v / top) * 100));
}
/** Leitura pessoal da caixa: signo, uma das palavras escolhidas, o sinal e a pergunta. */
function boxReading(record: LunaPerson, index: number) {
  const s = signOf(record.birthDate), z = (s + BOXES[index][1]) % 12, theme = BOX_THEME[index];
  const pick = record.picks[index % record.picks.length];
  const line = WORD_LINE[pick].replace("{t}", theme).replace("{T}", theme[0].toUpperCase() + theme.slice(1));
  return {
    bars: yearBars(z),
    html: `<p class="lead">${BOX_SIGN[index][s]}</p><h3>Por que ${MONTHS[span(z).month].toLowerCase()}?</h3><p>É quando o Sol passa por ${SIG[z][0]}. Para quem é de ${SIG[s][0]}, isso acende ${AREA[BOXES[index][1]][0]}.</p><h3>${WORDS[pick][0]}, a palavra que você estourou</h3><p>${line}</p><h3>O sinal de que começou</h3><p>${BOX_CUE[index]}</p><p class="ask"><b>A Luna quer saber:</b> ${BOX_ASK[index]}</p>`,
  };
}

const doAvoid = (a: string[]) => `<div class="yn"><p><b>Faça</b><br>${a[5]}</p><p><b>Evite</b><br>${a[6]}</p></div>`;

/** Parte grátis: signo, virada e só o nome do mês da caixa escolhida. */
export function lunaFree(record: LunaRecord) {
  const sign = signOf(record.birthDate);
  const box = record.box === null ? null : BOXES[record.box];
  return {
    name: record.name, sign, cusp: cuspOf(record.birthDate), picks: record.picks, card: record.card,
    box: record.box, boxMonth: box ? MONTHS[span((sign + box[1]) % 12).month] : null, boxText: box ? box[2] : null,
    boxRead: record.box === null ? null : boxReading(record, record.box),
    moons: MOON.length,
  };
}

/** Parte paga: só chamar quando o pagamento estiver confirmado. */
export function lunaFull(record: LunaPerson) {
  const s = signOf(record.birthDate);
  const area = (z: number) => AREA[(z - s + 12) % 12];

  const boxes = BOXES.map(([name, house, text], i) => {
    const z = (s + house) % 12, when = span(z), a = AREA[house];
    const main = i === 0 ? a[3] : i === 1 ? a[4] : "";
    const extra = i === 0 || i === 1 ? "" : `<h3>No amor</h3><p>${a[3]}</p><h3>No dinheiro</h3><p>${a[4]}</p>`;
    return {
      name, text, month: MONTHS[when.month], read: boxReading(record, i),
      html: `<h3>As datas</h3><p>De <b>${between(when.from, when.to)}</b>, o Sol passa por ${SIG[z][0]}. Para ${SIG[s][0]}, isso mexe com ${a[0]}.</p>${i === 0 ? `<p>Vênus, ligada ao amor, passa por ali de <b>${venusIn(z)}</b>. São dias para marcar também.</p>` : ""}<h3>O que acontece</h3><p>${a[2]}</p>${main ? `<p>${main}</p>` : ""}${extra}${doAvoid(a)}`,
    };
  });

  const months = MONTHS.map((label, i) => {
    const a = area(monthSign(i));
    const events: Array<[number, string]> = [
      ...MOON.filter((x) => x[0] === i).map((x): [number, string] => [x[1], `Lua ${x[2] ? "cheia" : "nova"} em ${SIG[x[3]][0]}: ${x[2] ? "algo chega ao ponto alto n" : "bom dia para um novo começo n"}${area(x[3])[0]}.`]),
      ...VEN.filter((x, k) => x[0] === i && k > 0).map((x): [number, string] => [x[1], `Vênus entra em ${SIG[x[2]][0]}: semanas mais leves para ${area(x[2])[0]}.`]),
      ...MER.filter((x) => x[0] === i).map((x): [number, string] => [x[1], x[2]]),
      ...(i === 6 ? [[26, `Júpiter entra em Virgem. A área que mais cresce passa a ser ${area(5)[0]}.`] as [number, string]] : []),
    ].sort((x, y) => x[0] - y[0]);
    return {
      theme: a[1],
      html: `<h2>${label}: ${a[1].toLowerCase()}</h2><p>${a[2]}</p><h3>No amor</h3><p>${a[3]}</p><h3>No dinheiro</h3><p>${a[4]}</p>${doAvoid(a)}<h3>Dias para marcar</h3><ul>${events.map((e) => `<li><b>${e[0]}/${i + 1}</b><span>${e[1]}</span></li>`).join("")}</ul>`,
    };
  });

  const card = CARDS[record.card];
  const self = [
    `<h2>${card[0]}</h2><p>${card[1]}</p><p>Use como pergunta para 2027, não como sentença: a carta foi sorteada, e quem dá sentido a ela é você.</p>`,
    ...record.picks.map((i) => `<h2>${WORDS[i][0]}</h2><p>${WORDS[i][1]}</p><h3>Sua força</h3><p>${DEEP[i][0]}</p><h3>O outro lado</h3><p>${DEEP[i][1]}</p><h3>No amor</h3><p>${DEEP[i][2]}</p>`),
    `<h2>Onde 2027 cresce</h2><p>Júpiter, ligado a crescimento, fica em Leão até <b>26/7</b>. Para você, a área que mais ganha espaço é <b>${area(4)[0]}</b>. ${area(4)[2]}</p><p>Depois ele passa para Virgem, e o foco vira <b>${area(5)[0]}</b>. ${area(5)[2]}</p>`,
  ];
  return { boxes, months, self };
}

/** "Nós dois": leitura do casal pela distância entre os signos solares. */
export function lunaDuo(record: LunaPerson, duo: LunaDuo) {
  const s = signOf(record.birthDate), o = signOf(duo.birthDate);
  const distance = Math.min((o - s + 12) % 12, (s - o + 12) % 12);
  const pair = PAR[distance];
  const score = (x: number) => [3, 0, 2, -1, 3, 0, -1][Math.min((x + 12) % 12, (12 - x) % 12)] ?? 0;
  const best = Array.from({ length: 12 }, (_, z) => z)
    .sort((a, b) => score((b - s + 12) % 12) + score((b - o + 12) % 12) - score((a - s + 12) % 12) - score((a - o + 12) % 12))[0];
  const when = span(best);
  return `<h2>${SIG[s][0]} e ${SIG[o][0]}: ${pair[0].toLowerCase()}</h2><p>${duo.name ? `${esc(duo.name)} ` : "Essa pessoa "}${SIG[o][1]}. Você ${SIG[s][1]}.</p><h3>O que une</h3><p>${pair[1]}</p><h3>Onde pega</h3><p>${pair[2]}</p><h3>O combinado da Luna</h3><p>${pair[3]}</p><h3>Um bom período para os dois</h3><p>De <b>${between(when.from, when.to)}</b>, com o Sol em ${SIG[best][0]}. Marquem algo especial.</p>`;
}
