// Perguntas e vales do presente de casal: usados pela tela e pelo servidor.
export type Ask = { id: string; title: string; ask: string; tip: string; starts: string[] };
export const ASKS: Ask[] = [
  { id: "memory", title: "O momento que eu guardo", ask: "Qual momento pequeno de vocês não sai da sua cabeça?", tip: "Conte onde foi e um detalhe. Quanto mais simples, mais bonito.", starts: ["Eu nunca esqueci daquele dia em que ", "A gente estava voltando para casa e ", "Você nem deve lembrar, mas "] },
  { id: "detail", title: "O que só eu reparo", ask: "O que essa pessoa faz sem perceber, e você adora?", tip: "Um jeito, uma mania, uma cara. Algo que mais ninguém nota.", starts: ["Adoro o jeito que você ", "Você sempre faz uma cara quando ", "Eu fico te olhando quando você "] },
  { id: "thanks", title: "O que eu nunca agradeci", ask: "O que essa pessoa fez por você e talvez nem saiba o quanto valeu?", tip: "Pense num dia difícil em que ela esteve do seu lado.", starts: ["Naquele dia ruim, você ", "Nunca te agradeci por não desistir quando ", "Você segurou a barra quando "] },
  { id: "unsaid", title: "O que eu quase não falo", ask: "O que você sente e quase nunca diz?", tip: "Aqui pode ser direto. É a parte que mais vão reler.", starts: ["Eu falo pouco, mas ", "Com você eu consigo ", "Tenho orgulho de você porque "] },
  { id: "future", title: "O que eu quero viver com você", ask: "O que você quer viver com essa pessoa em 2027?", tip: "Um plano de verdade, grande ou pequeno.", starts: ["Em 2027, quero que a gente ", "Quero acordar com você em ", "Ainda vou te levar para "] },
];
export const GIFT_WORDS = ["Carinho", "Coragem", "Humor", "Calma", "Abrigo", "Força", "Doçura", "Parceria", "Paciência", "Luz", "Loucura boa", "Paz"];
/** "Quem é mais?": quem dá responde antes, quem recebe tenta combinar. 0 = quem dá, 1 = quem recebe. */
export const WHO = ["Quem se apaixonou primeiro?", "Quem dorme no meio do filme?", "Quem demora mais para se arrumar?", "Quem rouba a coberta?", "Quem pede desculpa primeiro?"];
export const VOUCHERS = ["Um jantar feito por mim", "Café na cama", "Um filme que você escolhe", "Massagem sem pressa", "Um dia inteiro sem celular", "Eu lavo a louça a semana toda", "Um passeio surpresa", "Um abraço para encerrar qualquer briga"];
export const COLORS = ["teal", "pink", "blue", "gold"] as const;
export type Color = (typeof COLORS)[number];
export type GiftInput = {
  from: string; to: string; fromBirth: string; toBirth: string; since: string; fromColor: Color; toColor: Color;
  answers: Record<string, string>; words: number[]; vouchers: number[]; who?: number[]; photos: string[]; letter: string;
};
export type GiftView = {
  from: string; to: string; fromColor: Color; toColor: Color; since: string; example?: boolean; until?: number;
  sky: { moon: number; name: string; line: string; fullMoons: number };
  cards: Array<{ title: string; text: string }>; who: number[]; words: string[]; vouchers: string[]; photos: string[]; letter: string;
  pair: { type: string; lead: string; love: string; months: string[]; ideas: string[] };
};
