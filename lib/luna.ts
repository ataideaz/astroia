// Luna · "Seu 2027": cálculo do céu e textos pagos. Só no servidor.
import { AREA, CARDS, DEEP, MER, MOON, PAR, SIG, VEN, WORDS } from "./luna-data";
import { BOND, DATES, LOVE, PAIRCARDS, PHASE, PLEASE, SEEN, SEND, WEEK, XRAY } from "./luna-duo";
import { BOX_AREA, BOX_SIGN, BOX_THEME, WORD_LINE } from "./luna-boxes";
import { AREA_MORE, MEET, MEET_OTHER, NEST, PLANET, RULER, RULER_LINE, SPARK, VAR } from "./luna-person";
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

/** Planetas do nascimento que contam em cada caixa (o primeiro pesa mais). */
const POINTS = [[3, 1], [3, 5], [4, 0], [4, 2], [1, 3], [4, 1], [1, 0], [5, 2], [2, 0], [5, 3]];
const PASS = ["o Sol", "Vênus", "Marte", "Júpiter"];
const lower = (text: string) => text[0].toLowerCase() + text.slice(1);
const upper = (text: string) => text[0].toUpperCase() + text.slice(1);
/** "a sua Vênus", "o seu Marte" */
const own = (p: number) => `${PLANET[p][1]} ${PLANET[p][0]}`;
const inSign = (sky: Sky, p: number) => `${SIG[sky.sign[p]][0]}${p === 1 && sky.moonMaybe ? " (sem a hora do nascimento, é o mais provável)" : ""}`;
/** Escolhe entre n textos pelo céu do nascimento, pelas palavras e pela carta: sempre igual para a mesma pessoa. */
function vary(record: LunaPerson, sky: Sky, place: number, kind: number, n: number) {
  return (Math.floor(sky.lon[[1, 2, 4, 3, 0][kind]] / 4) + record.picks[kind % 3] * (kind + 2) + record.card + place * (kind + 3)) % n;
}
/** Uma das 3 frases do encontro: o ângulo e o mês escolhem, para a lista não se repetir. */
const meetLine = (x: Meet) => MEET[x.who][x.natal][(x.month + x.angle / 60) % 3];
/** Fica com os encontros mais fortes, sem repetir a mesma frase na lista. */
function noRepeat(list: Meet[], max: number) {
  const said = new Set<string>();
  return list.filter((x) => { const line = meetLine(x); if (said.size >= max || said.has(line)) return false; said.add(line); return true; });
}
function meetText(x: Meet) {
  const verb = x.angle === 0 ? "encontra" : x.angle === 180 ? "fica de frente para" : x.angle === 120 ? "favorece" : "dá uma força para";
  return `${upper(PASS[x.who])} ${verb} ${own(x.natal)}: ${meetLine(x)}${x.angle === 180 ? ", só cuide do exagero" : ""}.${x.natal === 1 ? " (Dia aproximado.)" : ""}`;
}
const meetItem = (x: Meet) => `<li><b>${x.day}/${x.month + 1}</b><span>${meetText(x)}</span></li>`;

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
function boxReading(record: LunaPerson, index: number, sky = natalSky(record.birthDate), years = yearsOf(sky, signOf(record.birthDate))) {
  const s = signOf(record.birthDate), theme = BOX_THEME[index], year = years[index], ruler = RULER[index], v = VAR[index];
  // O lado que fala nesta caixa: Sol, Lua ou Marte do nascimento.
  const side = [0, 1, 4][vary(record, sky, index, 4, 3)], sideSign = side ? sky.sign[side] : s;
  const pick = record.picks[(index + record.card) % record.picks.length];
  const line = WORD_LINE[pick].replace("{t}", theme).replace("{T}", upper(theme));
  return {
    bars: year.bars, best: year.best,
    html: `<h3>${upper(own(ruler))} em ${SIG[sky.sign[ruler]][0]}</h3><p class="lead">${RULER_LINE[index][sky.sign[ruler]]}${ruler === 1 && sky.moonMaybe ? " (A Lua trocou de signo no dia em que você nasceu. Sem a hora, esse é o mais provável.)" : ""}</p><h3>Por que ${MONTHS[year.best].toLowerCase()}?</h3><p>${year.why}</p><h3>O seu lado ${SIG[sideSign][0]}</h3><p>${["Vem do seu Sol.", "Vem da sua Lua.", "", "", "Vem do seu Marte."][side]} ${BOX_SIGN[index][sideSign]}</p><h3>${WORDS[pick][0]}, a palavra que você estourou</h3><p>${line}</p><h3>O sinal de que começou</h3><p>${v.cue[vary(record, sky, index, 0, 5)]}</p><div class="qa" data-q="sig"></div><div class="ask"><p><b>A Luna quer saber:</b> ${v.ask[vary(record, sky, index, 1, 5)]}</p><div class="qa" data-q="ask"></div></div>`,
  };
}

const doAvoid = (a: string[]) => `<div class="yn"><p><b>Faça</b><br>${a[5]}</p><p><b>Evite</b><br>${a[6]}</p></div>`;

/** Parte grátis: signo, virada e só o nome do mês da caixa escolhida. */
export function lunaFree(record: LunaRecord) {
  const sign = signOf(record.birthDate);
  const box = record.box === null ? null : BOXES[record.box];
  const read = record.box === null ? null : boxReading(record, record.box);
  return {
    name: record.name, sign, cusp: cuspOf(record.birthDate), picks: record.picks, card: record.card,
    box: record.box, boxMonth: read ? MONTHS[read.best] : null, boxText: box ? box[2] : null,
    boxRead: read && { bars: read.bars, html: read.html },
    moons: MOON.length,
  };
}

/** Parte paga: só chamar quando o pagamento estiver confirmado. */
export function lunaFull(record: LunaPerson) {
  const s = signOf(record.birthDate), sky = natalSky(record.birthDate);
  const area = (z: number) => AREA[(z - s + 12) % 12];

  // Cada encontro aparece numa caixa só, para as listas não se repetirem.
  const used = new Set<string>();
  const years = yearsOf(sky, s);
  const boxes = BOXES.map(([name, house, text], i) => {
    const z = (s + house) % 12, when = span(z), read = boxReading(record, i, sky, years), v = VAR[i];
    const days = noRepeat(meetings(sky, POINTS[i]).filter((x) => !used.has(`${x.who}${x.natal}${x.month}-${x.day}`))
      .sort((a, b) => b.power * (b.natal === POINTS[i][0] ? 1.5 : 1) - a.power * (a.natal === POINTS[i][0] ? 1.5 : 1)), 4)
      .sort((a, b) => a.month - b.month || a.day - b.day);
    days.forEach((x) => used.add(`${x.who}${x.natal}${x.month}-${x.day}`));
    return {
      name, text, month: MONTHS[read.best], read: { bars: read.bars, html: read.html },
      html: `<h3>Os seus dias em 2027</h3>${i ? "" : "<p>Saem do céu do dia em que você nasceu. Outra pessoa do seu signo tem outras datas.</p>"}<ul>${days.map(meetItem).join("")}</ul><p>O Sol passa por essa área de <b>${between(when.from, when.to)}</b>.${i === 0 ? ` Vênus passa por ali de <b>${venusIn(z)}</b>.` : ""}</p><h3>O que acontece</h3><p>${v.what[vary(record, sky, i, 4, 4)]}</p>${doAvoid(["", "", "", "", "", v.yes[vary(record, sky, i, 2, 5)], v.no[vary(record, sky, i, 3, 5)]])}`,
    };
  });

  const all = meetings(sky, [0, 1, 2, 3, 4, 5]);
  const months = MONTHS.map((label, i) => {
    const stars = boxes.filter((b) => b.month === label).map((b) => b.name);
    const house = (monthSign(i) - s + 12) % 12, base = AREA[house], more = AREA_MORE[house];
    const pickOne = (kind: number, first: string) => [first, more[kind * 2], more[kind * 2 + 1]][vary(record, sky, i, kind, 3)];
    const a = [base[0], base[1], ...[0, 1, 2, 3, 4].map((kind) => pickOne(kind, base[kind + 2]))];
    const mine = noRepeat(all.filter((x) => x.month === i).sort((x, y) => y.power - x.power), 5).sort((x, y) => x.day - y.day);
    const events: Array<[number, string]> = [
      ...MOON.filter((x) => x[0] === i).map((x): [number, string] => [x[1], `Lua ${x[2] ? "cheia" : "nova"} em ${SIG[x[3]][0]}: ${x[2] ? "ponto alto n" : "comece algo n"}${area(x[3])[0]}.`]),
      ...VEN.filter((x, k) => x[0] === i && k > 0).map((x): [number, string] => [x[1], `Vênus entra em ${SIG[x[2]][0]}: leveza para ${area(x[2])[0]}.`]),
      ...MER.filter((x) => x[0] === i).map((x): [number, string] => [x[1], x[2]]),
      ...(i === 6 ? [[26, `Júpiter entra em Virgem. A área que mais cresce passa a ser ${area(5)[0]}.`] as [number, string]] : []),
    ].sort((x, y) => x[0] - y[0]);
    return {
      theme: a[1],
      html: `<h2>${label}: ${a[1].toLowerCase()}</h2>${stars.length ? `<p class="ask"><b>O auge do ano em:</b> ${stars.join(" e ")}.</p>` : ""}<p>${a[2]}</p><h3>No amor</h3><p>${a[3]}</p><h3>No dinheiro</h3><p>${a[4]}</p>${doAvoid(a)}${mine.length ? `<h3>Os seus dias</h3><ul>${mine.map(meetItem).join("")}</ul>` : ""}<h3>O céu do mês</h3><ul>${events.map((e) => `<li><b>${e[0]}/${i + 1}</b><span>${e[1]}</span></li>`).join("")}</ul>`,
    };
  });

  const card = CARDS[record.card];
  const jup = noRepeat(all.filter((x) => x.who === 3).sort((a, b) => b.power - a.power), 5).sort((a, b) => a.month - b.month || a.day - b.day);
  const self = [
    `<h2>O céu do seu nascimento</h2>${[["por dentro, você", 1], ["pensando, você", 2], ["no amor, você", 3], ["na hora de agir, você", 4], ["quando cresce, você", 5]].map(([how, p]) => `<p><b>${PLANET[p as number][0]} em ${inSign(sky, p as number)}:</b> ${how} ${SIG[sky.sign[p as number]][1]}.</p>`).join("")}<p>É por isso que duas pessoas de ${SIG[s][0]} não são iguais, nem têm o mesmo 2027.</p>`,
    `<h2>${card[0]}</h2><p>${card[1]}</p><p>Carta sorteada é pergunta, não sentença.</p>`,
    ...record.picks.map((i) => `<h2>${WORDS[i][0]}</h2><p>${WORDS[i][1]}</p><h3>Sua força</h3><p>${DEEP[i][0]}</p><h3>O outro lado</h3><p>${DEEP[i][1]}</p><h3>No amor</h3><p>${DEEP[i][2]}</p>`),
    `<h2>Onde 2027 cresce</h2>${jup.length ? `<h3>Quando Júpiter toca o seu céu</h3><ul>${jup.map(meetItem).join("")}</ul>` : ""}<p>Júpiter, ligado a crescimento, fica em Leão até <b>26/7</b>. Para você, a área que mais ganha espaço é <b>${area(4)[0]}</b>. ${area(4)[2]}</p><p>Depois ele passa para Virgem, e o foco vira <b>${area(5)[0]}</b>. ${area(5)[2]}</p>`,
  ];
  return { boxes, months, self };
}

/** Recado do mês a dois: pede conversa, leve ou favorável. */
const TONE = [
  ["<b>Mês de conversar:</b> falem cedo, antes de acumular.", "<b>Mês de conversar:</b> um vai querer correr e o outro parar. Avisem o ritmo.", "<b>Mês de conversar:</b> escolham um assunto por vez e deixem o resto para depois.", "<b>Mês de conversar:</b> perguntem antes de supor. Metade da briga some aí."],
  ["<b>Mês leve:</b> bom para manter os combinados.", "<b>Mês leve:</b> aproveitem para rir de alguma coisa boba juntos.", "<b>Mês leve:</b> dá para resolver uma pendência sem drama.", "<b>Mês leve:</b> cuidem do básico, como jantar, abraço e sono."],
  ["<b>Mês de vocês:</b> marquem algo especial.", "<b>Mês de vocês:</b> é a hora daquele pedido ou daquele plano.", "<b>Mês de vocês:</b> digam em voz alta o que está dando certo.", "<b>Mês de vocês:</b> tirem um dia só para os dois, sem mais ninguém."],
];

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
  const pair = PAR[distance], bond = [BOND[heat][0], BOND[heat][1], BOND[distance][2], BOND[dream][3]], picks = duo.picks ?? [], card = PAIRCARDS[duo.card ?? 0], phase = PHASE[duo.phase ?? 0];
  const n = duo.name ? esc(duo.name) : "essa pessoa", N = duo.name ? n : "Essa pessoa";
  const fill = (text: string) => text.replaceAll("{n}", n).replaceAll("{N}", N);
  // Quanto um signo do céu favorece os dois ao mesmo tempo (aspectos com o Sol de cada um).
  const score = (x: number) => [3, 0, 2, -1, 3, 0, -1][Math.min((x + 12) % 12, (12 - x) % 12)] ?? 0;
  const both = (z: number) => [0, 1, 3].reduce((sum, p) => sum + score(z - (p ? me[p] : s)) + score(z - (p ? them[p] : o)), 0);
  const best = Array.from({ length: 12 }, (_, z) => z).sort((a, b) => both(b) - both(a))[0];
  const when = span(best);

  const same = picks.filter((i) => record.picks.includes(i)).map((i) => WORDS[i][0]);
  const parts = [
    { title: "O jeito de amar", punch: me[3] === them[3] ? "Mesmo coração" : "Dois jeitos", html: `<h3>Você, com Vênus em ${SIG[me[3]][0]}</h3><p>Você ${LOVE[me[3]][0]}</p><h3>${N}, com Vênus em ${SIG[them[3]][0]}</h3><p>${N} ${LOVE[them[3]][0]}</p><h3>O que conquista ${n}</h3><p>${LOVE[them[3]][2]}</p><h3>O que conquista você</h3><p>${LOVE[me[3]][2]}</p>` },
    { title: "O que une vocês", punch: pair[0], html: `<p class="lead">${pair[1]}</p><h3>${phase[0]}</h3><p>${fill(phase[1])}</p><h3>As duas Luas</h3><p>${NEST[apart(me[1], them[1])]}</p><h3>Para onde vocês vão</h3><p>${bond[3]}</p>` },
    { title: "A química", punch: bond[0], html: `<p class="lead">${bond[1]}</p><h3>O seu Marte e a Vênus de ${n}</h3><p>${SPARK[heat]}</p><h3>No dia a dia e no dinheiro</h3><p>${bond[2]}</p>` },
    { title: "Onde pega", punch: "Respira antes", html: `<p class="lead">${pair[2]}</p><h3>Na briga</h3><p>Você, com Marte em ${SIG[me[4]][0]}, ${LOVE[me[4]][1]}</p><p>${N}, com Marte em ${SIG[them[4]][0]}, ${LOVE[them[4]][1]}</p><h3>O que ${n} precisa ouvir</h3><p class="ask">“${LOVE[them[1]][3]}”</p><h3>O combinado da Luna</h3><p>${pair[3]}</p>` },
    { title: `O que você vê em ${n}`, punch: picks.map((i) => WORDS[i][0]).join(", "), html: `${picks.map((i) => `<h3>${WORDS[i][0]}</h3><p>${fill(SEEN[i][0])}</p><p><b>Quando aperta:</b> ${fill(SEEN[i][1])}</p>`).join("")}<p class="ask">${same.length ? `<b>Repara:</b> ${same.join(" e ")} ${same.length > 1 ? "estão" : "está"} nas suas palavras também. O que você enxerga em ${n} mora em você.` : `<b>Repara:</b> nenhuma palavra é igual às suas. Você se encanta pelo que é diferente, e é aí que vocês mais aprendem.`}</p>` },
    { title: "A carta de vocês", punch: card[0], html: `<p class="lead">${card[1]}</p><h3>Façam juntos</h3><p>${card[2]}</p><p>Carta sorteada é pergunta para os dois, não sentença.</p>` },
  ];

  const xray = XRAY.map(({ name, by, text }, i) => {
    // Mercúrio, Vênus e Marte, Lua, Sol e Júpiter dos dois
    const level = by[[apart(me[2], them[2]), heat, apart(me[1], them[1]), distance, dream][i]];
    return { name, level, text: text[level <= 2 ? 0 : level === 3 ? 1 : 2] };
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
  const seen = Math.floor(theirSky.lon[1] / 5) + Math.floor(mySky.lon[3] / 5) + record.card;
  const months = MONTHS.map((label, i) => {
    const hers = days[1].find((x) => x.month === i), his = days[0].find((x) => x.month === i);
    const z = monthSign(i), mine = (z - s + 12) % 12, theirs = (z - o + 12) % 12, rank = order.indexOf(i);
    const level = rank < 3 ? 2 : rank > 8 ? 0 : 1;
    const focus = mine === theirs ? `O foco de vocês dois é o mesmo: <b>${focusOf(mine)}</b>.` : `<b>O foco para você:</b> ${focusOf(mine)}.<br><b>Para ${n}:</b> ${focusOf(theirs)}.`;
    return {
      level, tag: ["Conversar", "Leve", "De vocês"][level],
      html: `<h2>${label} a dois</h2><p>${focus}</p><h3>No amor</h3><p>${[AREA[mine][3], AREA_MORE[mine][2], AREA_MORE[mine][3]][(vary(record, mySky, i, 1, 3) + Math.floor(theirSky.lon[3] / 7)) % 3]}</p><h3>O que agrada ${n}</h3><p>${upper(PLEASE[theirs][(seen + i) % 3])}.</p>${his || hers ? `<h3>Dias bons</h3><ul>${his ? `<li><b>${his.day}/${i + 1}</b><span>Para você: ${meetLine(his)}.</span></li>` : ""}${hers ? `<li><b>${hers.day}/${i + 1}</b><span>Para ${n}: ${MEET_OTHER[hers.who][hers.natal]}.</span></li>` : ""}</ul>` : ""}<p class="ask">${TONE[level][(rank + record.card + (duo.card ?? 0) + picks[0]) % 4 || 0]}</p>`,
    };
  });

  const nights = MOON.map((x) => ({ x, value: both(x[3]) })).sort((a, b) => b.value - a.value || a.x[0] - b.x[0]).slice(0, 5)
    .sort((a, b) => a.x[0] - b.x[0] || a.x[1] - b.x[1])
    .map(({ x }) => `<li><b>${x[1]}/${x[0] + 1}</b><span>Lua ${x[2] ? "cheia" : "nova"} em ${SIG[x[3]][0]}: ${x[2] ? "noite boa para falar do que sentem." : "bom dia para combinar algo novo."}</span></li>`).join("");

  const a = me[3] % 4, b = them[3] % 4, mine = DATES[a], theirs = DATES[b], extra = DATES[(b + 2) % 4];
  return {
    type: pair[0], signs: [s, o], phase: phase[0], words: picks.map((i) => WORDS[i][0]), parts, xray, months,
    dates: `<h2>Datas para marcar a dois</h2><p>O melhor período é de <b>${between(when.from, when.to)}</b>, com o Sol em ${SIG[best][0]}.</p><ul>${nights}</ul>`,
    ideas: [...theirs, ...(a === b ? extra : mine)],
    send: SEND[them[1]], week: WEEK.map((options, i) => options[(seen + i * (1 + (record.card % 2))) % 3]),
  };
}
