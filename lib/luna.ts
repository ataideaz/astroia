// Luna · "Seu 2027": cálculo do céu e textos pagos. Só no servidor.
import { AREA, CARDS, DEEP, MER, MOON, PAR, SIG, VEN, WORDS } from "./luna-data";
import { BOND, DATES, LOVE, PAIRCARDS, PHASE, PLEASE, SEEN, SEND, WEEK, XRAY } from "./luna-duo";
import { BOX_ASK, BOX_CUE, BOX_SIGN, BOX_THEME, WORD_LINE } from "./luna-boxes";

export type LunaPerson = { name: string; birthDate: string; picks: number[]; card: number };
export type LunaDuo = { name: string; birthDate: string; saves: number; mate: "o" | "a"; /** O que a pessoa escolheu sobre o par: 3 palavras, carta e momento. */ picks?: number[]; card?: number; phase?: number };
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

/** Força de cada mês numa área: Sol (peso maior), Vênus e luas passando por ela, e o Sol em signos que conversam com ela. 0 a 100. */
function yearBars(sign: number) {
  const raw = Array<number>(12).fill(0);
  DAYS.forEach((d) => { const x = Math.abs(d[2] - sign); raw[d[0]] += [6, 0.4, 1.4, 0.8, 2, 0.4, 1.7][Math.min(x, 12 - x)]; });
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
    html: `<p class="lead">${BOX_SIGN[index][s]}</p><h3>Por que ${MONTHS[span(z).month].toLowerCase()}?</h3><p>É quando o Sol passa por ${SIG[z][0]}. Para quem é de ${SIG[s][0]}, isso acende ${AREA[BOXES[index][1]][0]}.</p><h3>${WORDS[pick][0]}, a palavra que você estourou</h3><p>${line}</p><h3>O sinal de que começou</h3><p>${BOX_CUE[index]}</p><div class="qa" data-q="sig"></div><div class="ask"><p><b>A Luna quer saber:</b> ${BOX_ASK[index]}</p><div class="qa" data-q="ask"></div></div>`,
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

/** "Nós dois": as escolhas sobre a outra pessoa já foram feitas? (compras antigas só tinham a data) */
export const duoReady = (duo: LunaDuo) => duo.picks?.length === 3 && duo.card !== undefined && duo.phase !== undefined;

/** "Nós dois": tudo pela combinação dos signos solares, das 3 palavras, da carta e do momento do casal. */
export function lunaDuo(record: LunaPerson, duo: LunaDuo) {
  const s = signOf(record.birthDate), o = signOf(duo.birthDate);
  const distance = Math.min((o - s + 12) % 12, (s - o + 12) % 12);
  const pair = PAR[distance], bond = BOND[distance], picks = duo.picks ?? [], card = PAIRCARDS[duo.card ?? 0], phase = PHASE[duo.phase ?? 0];
  const n = duo.name ? esc(duo.name) : "essa pessoa", N = duo.name ? n : "Essa pessoa";
  const fill = (text: string) => text.replaceAll("{n}", n).replaceAll("{N}", N);
  // Quanto um signo do céu favorece os dois ao mesmo tempo (aspectos com o Sol de cada um).
  const score = (x: number) => [3, 0, 2, -1, 3, 0, -1][Math.min((x + 12) % 12, (12 - x) % 12)] ?? 0;
  const both = (z: number) => score(z - s) + score(z - o);
  const best = Array.from({ length: 12 }, (_, z) => z).sort((a, b) => both(b) - both(a))[0];
  const when = span(best);

  const same = picks.filter((i) => record.picks.includes(i)).map((i) => WORDS[i][0]);
  const parts = [
    { title: "O jeito de amar", punch: s === o ? "Mesmo coração" : "Dois jeitos", html: `<h3>Você</h3><p>Você ${LOVE[s][0]}</p><h3>${N}</h3><p>${N} ${LOVE[o][0]}</p><h3>O que conquista ${n}</h3><p>${LOVE[o][2]}</p>` },
    { title: "O que une vocês", punch: pair[0], html: `<p class="lead">${pair[1]}</p><h3>${phase[0]}</h3><p>${fill(phase[1])}</p><h3>Para onde vocês vão</h3><p>${bond[3]}</p>` },
    { title: "A química", punch: bond[0], html: `<p class="lead">${bond[1]}</p><h3>No dia a dia e no dinheiro</h3><p>${bond[2]}</p>` },
    { title: "Onde pega", punch: "Respira antes", html: `<p class="lead">${pair[2]}</p><h3>Na briga</h3><p>Você ${LOVE[s][1]}</p><p>${N} ${LOVE[o][1]}</p><h3>O que ${n} precisa ouvir</h3><p class="ask">“${LOVE[o][3]}”</p><h3>O combinado da Luna</h3><p>${pair[3]}</p>` },
    { title: `O que você vê em ${n}`, punch: picks.map((i) => WORDS[i][0]).join(", "), html: `${picks.map((i) => `<h3>${WORDS[i][0]}</h3><p>${fill(SEEN[i][0])}</p><p><b>Quando aperta:</b> ${fill(SEEN[i][1])}</p>`).join("")}<p class="ask">${same.length ? `<b>Repara:</b> ${same.join(" e ")} ${same.length > 1 ? "estão" : "está"} nas suas palavras também. O que você enxerga em ${n} mora em você.` : `<b>Repara:</b> nenhuma palavra é igual às suas. Você se encanta pelo que é diferente, e é aí que vocês mais aprendem.`}</p>` },
    { title: "A carta de vocês", punch: card[0], html: `<p class="lead">${card[1]}</p><h3>Façam juntos</h3><p>${card[2]}</p><p>Use a carta como conversa, não como sentença. Ela foi sorteada, e quem dá sentido são vocês.</p>` },
  ];

  const xray = XRAY.map(({ name, by, text }) => ({ name, level: by[distance], text: text[by[distance] <= 2 ? 0 : by[distance] === 3 ? 1 : 2] }));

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
  const own = (house: number) => (house === 0 ? "a própria vida" : AREA[house][0]);
  const months = MONTHS.map((label, i) => {
    const z = monthSign(i), mine = (z - s + 12) % 12, theirs = (z - o + 12) % 12, rank = order.indexOf(i);
    const level = rank < 3 ? 2 : rank > 8 ? 0 : 1;
    const focus = mine === theirs ? `O foco de vocês dois é o mesmo: <b>${own(mine)}</b>.` : `<b>O foco para você:</b> ${own(mine)}.<br><b>Para ${n}:</b> ${own(theirs)}.`;
    return {
      level, tag: ["Conversar", "Leve", "De vocês"][level],
      html: `<h2>${label} a dois</h2><p>${focus}</p><h3>No amor</h3><p>${AREA[mine][3]}</p><h3>O que agrada ${n}</h3><p>${PLEASE[theirs][0].toUpperCase()}${PLEASE[theirs].slice(1)}.</p><p class="ask">${["<b>Mês de conversar:</b> os ritmos se desencontram mais. Falem cedo, antes de acumular.", "<b>Mês leve:</b> sem grandes ondas. Bom para manter os combinados.", "<b>Mês de vocês:</b> o céu favorece os dois ao mesmo tempo. Marquem algo especial."][level]}</p>`,
    };
  });

  const nights = MOON.map((x) => ({ x, value: both(x[3]) })).sort((a, b) => b.value - a.value || a.x[0] - b.x[0]).slice(0, 5)
    .sort((a, b) => a.x[0] - b.x[0] || a.x[1] - b.x[1])
    .map(({ x }) => `<li><b>${x[1]}/${x[0] + 1}</b><span>Lua ${x[2] ? "cheia" : "nova"} em ${SIG[x[3]][0]}: ${x[2] ? "noite boa para falar do que sentem." : "bom dia para combinar algo novo."}</span></li>`).join("");

  const mine = DATES[s % 4], theirs = DATES[o % 4], extra = DATES[(o + 2) % 4];
  return {
    type: pair[0], signs: [s, o], phase: phase[0], words: picks.map((i) => WORDS[i][0]), parts, xray, months,
    dates: `<h2>Datas para marcar a dois</h2><p>O melhor período é de <b>${between(when.from, when.to)}</b>, com o Sol em ${SIG[best][0]}.</p><ul>${nights}</ul>`,
    ideas: [...theirs, ...(s % 4 === o % 4 ? extra : mine)],
    send: SEND[o], week: WEEK,
  };
}
