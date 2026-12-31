"use client";

import { useEffect, useRef, useState } from "react";
import { WHO, type GiftView } from "./gift-data";
import Owl, { type Act, type Mood } from "./owl";
import { Balloons, Hold, Meet, Puzzle, Scratch, Stars, TINTS, Ticket, Wheel, buzz } from "./plays";
import { play, startSound, stopSound } from "./sound";

function Together({ since }: { since: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { const tick = () => setNow(new Date()); tick(); const timer = setInterval(tick, 1000); return () => clearInterval(timer); }, []);
  if (!now) return null;
  const [y, m, d] = since.split("-").map(Number), start = new Date(y, m - 1, d);
  let months = (now.getFullYear() - y) * 12 + now.getMonth() - (m - 1);
  const mark = (n: number) => { const t = new Date(y, m - 1 + n, 1); t.setDate(Math.min(d, new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate())); return t; };
  if (mark(months) > now) months--;
  const days = Math.max(0, Math.floor((now.getTime() - mark(months).getTime()) / 86400000 + 0.05)), all = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - start.getTime()) / 86400000));
  const parts = [[Math.floor(months / 12), "ano", "anos"], [months % 12, "mês", "meses"], [days, "dia", "dias"]] as const;
  const two = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <div className="gf-time">{parts.map(([n, one, many]) => <div key={many}><b>{n}</b><span>{n === 1 ? one : many}</span></div>)}</div>
      <p aria-label="Contador de tempo juntos" className="gf-clock" role="img">{two(now.getHours())}h {two(now.getMinutes())}min {two(now.getSeconds())}s</p>
      <p>São <b>{all.toLocaleString("pt-BR")}</b> {all === 1 ? "dia" : "dias"} dividindo a mesma história.</p>
    </>
  );
}

function Moon({ angle }: { angle: number }) {
  const lit = (1 - Math.cos((angle * Math.PI) / 180)) / 2, r = 46, wax = angle < 180, rx = Math.abs(1 - 2 * lit) * r;
  // No Brasil (hemisfério sul), a Lua crescente ilumina o lado esquerdo.
  const side = wax ? 0 : 1, inner = lit > 0.5 ? side : 1 - side;
  return <svg aria-hidden="true" height="92" viewBox="0 0 112 112" width="92"><circle cx="56" cy="56" fill="#4b2a5e" r={r} /><path d={`M56 10A${r} ${r} 0 0 ${side} 56 102A${rx} ${r} 0 0 ${inner} 56 10z`} fill="#fff3c4" /><circle cx="56" cy="56" fill="none" r={r + 4} stroke="#ffe14d55" strokeWidth="4" /></svg>;
}

type Talk = { who: 0 | 1; text: string };
type Pose = { mood: [Mood, Mood]; act: [Act, Act]; talk: Talk | null };
const TRICKS: Array<[Act, Mood]> = [["spin", "happy"], ["jump", "wow"], ["flap", "happy"], ["dance", "wink"]];
const heart = "M50 90C10 62 2 44 4 28C8 4 38 0 50 22C62 0 92 4 96 28C98 44 90 62 50 90z";

/** onBack e onDone só existem na prévia de quem cria. make: mostra o convite para fazer um presente também. */
export default function Gift({ view, onBack, onDone, make }: { view: GiftView; onBack?: () => void; onDone?: () => void; make?: boolean }) {
  const [taps, setTaps] = useState(0), [at, setAt] = useState(-1), [ready, setReady] = useState<string[]>([]), [sound, setSound] = useState(false);
  const [pose, setPose] = useState<Pose>({ mood: ["open", "open"], act: ["", ""], talk: null }), [burst, setBurst] = useState(0), [photo, setPhoto] = useState(0);
  const [open, setOpen] = useState(0), [read, setRead] = useState(0), [guess, setGuess] = useState<number[]>([]), [ask, setAsk] = useState(0), [flip, setFlip] = useState<number[]>([]), [idea, setIdea] = useState(""), [torn, setTorn] = useState<number[]>([]);
  const head = useRef<HTMLHeadingElement>(null), calm = useRef<ReturnType<typeof setTimeout>>(undefined), trick = useRef(0), shy = useRef(false);
  const { from, to } = view, [y, m, d] = view.since.split("-"), chat = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
  useEffect(() => () => { stopSound(); clearTimeout(calm.current); }, []);

  /** Muda a cara das corujas; o movimento acaba sozinho, a cara fica. */
  const react = (mood: [Mood, Mood], act: [Act, Act], talk?: Talk | null) => {
    clearTimeout(calm.current); setPose((old) => ({ mood, act, talk: talk === undefined ? old.talk : talk }));
    calm.current = setTimeout(() => setPose((old) => ({ ...old, act: ["", ""] })), 1300);
  };
  const party = () => setBurst((n) => n + 1);
  const say = (who: 0 | 1, text: string): Talk => ({ who, text });
  const poke = (who: 0 | 1) => { const [act, mood] = TRICKS[trick.current++ % TRICKS.length]; play("hoot"); buzz(); react(who ? [pose.mood[0], mood] : [mood, pose.mood[1]], who ? ["", act] : [act, ""]); };

  type Part = { id: string; name: string; title: string; hint?: string; hello: [Mood, Mood]; talk: Talk; body: (done: boolean, finish: (mood?: [Mood, Mood], act?: [Act, Act], talk?: Talk) => void) => React.ReactNode; free?: boolean; alone?: boolean };
  const hits = guess.filter((g, i) => g === view.who[i]).length;
  const parts: Part[] = [
    { id: "meet", name: "O encontro", title: `${from} e ${to}`, hint: `Arraste a coruja de ${from} até a sua.`, hello: ["open", "open"], talk: say(0, ""), alone: true,
      body: (done, finish) => <><Meet a={view.fromColor} b={view.toColor} done={done} names={[from, to]} onDone={() => finish()} />{done ? <><p>Juntos há</p><Together since={view.since} /></> : null}</> },
    { id: "sky", name: "O céu daquele dia", title: "O céu daquele dia", hint: "Ligue as estrelas na ordem, sem tirar o dedo.", hello: ["wow", "open"], talk: say(0, "Olha para cima! Falta ligar umas estrelas."),
      body: (done, finish) => <div className="gf-card gf-night"><Stars done={done} onDone={() => finish(["love", "love"], ["hug", "hug"], say(1, "Virou um coração!"))} />{done ? <div className="gf-moon"><Moon angle={view.sky.moon} /><p>Em {d}/{m}/{y}, a noite era de <b>{view.sky.name}</b>. {view.sky.line}{view.sky.fullMoons > 0 ? <> De lá para cá, {view.sky.fullMoons === 1 ? "uma Lua cheia já passou" : <><b>{view.sky.fullMoons}</b> Luas cheias já passaram</>} por vocês.</> : null}</p></div> : null}</div> },
    ...(view.photos.length ? [{ id: "photo", name: "As fotos", title: "Monte a foto de vocês", hint: "Arraste uma peça sobre a outra para trocar.", hello: ["wink", "wow"] as [Mood, Mood], talk: say(0, "Misturei tudo sem querer. Me ajuda?"),
      body: (done: boolean, finish: (mood?: [Mood, Mood], act?: [Act, Act], talk?: Talk) => void) => done && view.photos.length > 1 ? <><button aria-label={`Foto ${photo + 1} de ${view.photos.length}. Tocar para ver a próxima`} className="gf-photos" onClick={() => { setPhoto((photo + 1) % view.photos.length); play("pop"); }} type="button">{view.photos.map((src, i) => { const k = (i - photo + view.photos.length) % view.photos.length; return <img alt="" key={i} src={src} style={{ zIndex: 9 - k, transform: `rotate(${[-2, 4, -6, 7][k]}deg) translateY(${k * 5}px)` }} />; })}</button><p>Tem mais. Toque na foto para ver a próxima.</p></> : <Puzzle done={done} onDone={() => finish(["happy", "love"], ["jump", "jump"], say(1, "Ficou linda!"))} src={view.photos[0]} /> }] : []),
    ...(view.who.length ? [{ id: "who", name: "Quem é mais?", title: "Quem é mais?", hint: `${from} já respondeu. Será que vocês combinam?`, hello: ["wink", "open"] as [Mood, Mood], talk: say(0, "Eu já respondi. Agora é a sua vez!"),
      body: (done: boolean, finish: (mood?: [Mood, Mood], act?: [Act, Act], talk?: Talk) => void) => {
        if (done) return <div className="gf-card"><p className="gf-type">{hits} de {WHO.length}</p><p>{hits === WHO.length ? "Vocês se conhecem de cor." : hits > 2 ? "Vocês combinam bastante. O resto rende conversa." : "Cada um tem a sua versão da história. Vai dar assunto!"}</p><ul className="gf-ans">{WHO.map((q, i) => <li key={q}><span>{q}</span><b>{from} disse: {view.who[i] ? to : from}</b></li>)}</ul></div>;
        const told = guess.length > ask, right = guess[ask] === view.who[ask];
        return <div className="gf-card"><small>{ask + 1} de {WHO.length}</small><h3>{WHO[ask]}</h3><div className="gf-duel">{([0, 1] as const).map((k) => <button aria-pressed={told && guess[ask] === k} disabled={told} key={k} onClick={() => { const ok = view.who[ask] === k; setGuess([...guess, k]); play(ok ? "win" : "no"); buzz(ok ? 25 : [10, 40, 10]); if (ok) party(); react(ok ? ["happy", "happy"] : ["wow", "shy"], ok ? ["jump", "jump"] : ["nope", "nope"], say(0, ok ? "Eu também acho!" : "Ah, é? Eu disse o contrário!")); }} type="button"><Owl color={k ? view.toColor : view.fromColor} mood={told ? (guess[ask] === k ? "happy" : "open") : "open"} size={76} />{k ? to : from}</button>)}</div>
          <p className="gf-res" role="status">{told ? <>{right ? "Combinou!" : "Não combinou."} {from} respondeu <b>{view.who[ask] ? to : from}</b>.</> : ""}</p>{told ? <button className="gf-alt" onClick={() => { if (ask + 1 < WHO.length) { setAsk(ask + 1); react(["wink", "open"], ["nod", ""], say(0, "E essa aqui?")); } else finish(["love", "happy"], ["dance", "dance"], say(0, "Adorei jogar com você!")); }} type="button">{ask + 1 < WHO.length ? "Próxima pergunta" : "Ver o resultado"}</button> : null}</div>;
      } }] : []),
    { id: "say", name: `O que ${from} contou`, title: `O que ${from} quer te contar`, hint: `Segredo ${Math.min(read + 1, view.cards.length)} de ${view.cards.length}`, hello: ["shy", "wow"], talk: say(0, "Ai, que vergonha! Raspa devagar."),
      body: (_done, finish) => { const card = view.cards[read], shown = read < open; return <><Scratch key={card.title} onOpen={() => { if (shown) return; shy.current = false; setOpen(read + 1); play("win"); buzz([20, 40, 20]); party(); react(["love", "love"], ["nod", "jump"], say(1, ["Eu não sabia disso!", "Você reparou nisso?", "Agora eu chorei.", "Fala mais!", "Eu topo!"][read % 5])); if (read + 1 === view.cards.length) finish(["love", "love"], ["hug", "hug"], say(1, "Vem cá me dar um abraço.")); }} onRub={() => { if (!shy.current) { shy.current = true; react(["shy", "wow"], ["nope", ""], say(0, "Não olha!")); } }} open={shown} text={card.text} tint={TINTS[read % 6]} title={card.title} />
        <div className="gf-dots">{view.cards.map((c, i) => <button aria-label={`Segredo ${i + 1}`} aria-pressed={i === read} disabled={i > open} key={c.title} onClick={() => { shy.current = false; setRead(i); }} type="button" />)}</div>{shown && read + 1 < view.cards.length ? <button className="gf-alt" onClick={() => { setRead(read + 1); react(["shy", "open"], ["nope", ""], say(0, "Tem mais um.")); }} type="button">Próximo segredo</button> : null}</>; } },
    { id: "words", name: "As 3 palavras", title: `Você, na cabeça de ${from}`, hint: "Estoure os balões.", hello: ["wink", "wow"], talk: say(0, "Escolhi 3 palavras para você."),
      body: (done, finish) => <Balloons done={done} onDone={() => finish(["love", "happy"], ["dance", "spin"], say(0, "É assim que eu te vejo."))} onPop={() => { party(); react(["happy", "wow"], ["", "jump"]); }} words={view.words} /> },
    { id: "signs", name: "Os signos de vocês", title: "O que os signos dizem", hint: "Vire as 3 cartas.", hello: ["open", "wow"], talk: say(1, "Será que a gente combina?"),
      body: (done, finish) => <div className="gf-flips">{[
        ["A química", <><p className="gf-type">{view.pair.type}</p><p>{view.pair.lead}</p></>],
        ["O jeito de amar", <div className="gf-love" dangerouslySetInnerHTML={{ __html: view.pair.love }} key="l" />],
        ["Os melhores meses de 2027", <div className="gf-words" key="m">{view.pair.months.map((x, i) => <span key={x} style={{ background: TINTS[i] }}>{x}</span>)}</div>],
      ].map(([name, body], i) => done || flip.includes(i) ? <article className="gf-card gf-turned" key={i}><h3>{name}</h3>{body}</article> : <button className="gf-flip3" key={i} onClick={() => { const next = [...flip, i]; setFlip(next); play("star", i * 2); buzz(); react(["happy", "happy"], ["nod", "jump"]); if (next.length === 3) finish(["love", "love"], ["hug", "hug"], say(1, "Eu sabia!")); }} type="button"><svg aria-hidden="true" viewBox="0 0 100 92"><path d={heart} fill="#ffe14d" /></svg><b>{name}</b><span>Toque para virar</span></button>)}</div> },
    ...(view.pair.ideas.length > 2 ? [{ id: "wheel", name: "A roleta", title: "O próximo encontro", hint: "Gire e veja o que vocês vão fazer juntos.", hello: ["happy", "happy"] as [Mood, Mood], talk: say(1, "Eu giro! Eu giro!"),
      body: (_done: boolean, finish: (mood?: [Mood, Mood], act?: [Act, Act], talk?: Talk) => void) => <><Wheel ideas={view.pair.ideas} onDone={() => finish(["happy", "wow"], ["dance", "jump"], say(0, "Combinado!"))} onResult={setIdea} />{idea ? <div className="gf-card"><h3>{idea}</h3><a className="gf-link" href={chat(`${from}, a roleta escolheu: ${idea}. Que dia a gente vai?`)} rel="noreferrer" target="_blank">Combinar o dia com {from}</a></div> : null}</> }] : []),
    ...(view.vouchers.length ? [{ id: "vale", name: "Os vales", title: "Seus vales", hint: `Destaque quando quiser. ${from} vai ter que cumprir.`, hello: ["wow", "wink"] as [Mood, Mood], talk: say(0, "Onde eu fui me meter…"), free: true,
      body: () => <>{view.vouchers.map((x, i) => <Ticket href={chat(`${from}, quero usar o meu vale: ${x}!`)} key={x} onTear={() => { setTorn([...torn, i]); react(["wow", "happy"], ["nope", "dance"], say(0, "Tá bom, eu cumpro!")); }} text={x} torn={torn.includes(i)} />)}</> }] : []),
    { id: "letter", name: "A carta", title: "Falta uma coisa", hint: "Segure o coração até encher.", hello: ["shy", "open"], talk: say(0, "Essa parte é a mais importante."),
      body: (done, finish) => done ? <div className="gf-letter"><p>{view.letter}</p><b>{from}</b></div> : <Hold onBeat={(on) => react(on ? ["love", "wow"] : ["shy", "open"], on ? ["nod", "nod"] : ["", ""])} onDone={() => finish(["love", "love"], ["hug", "hug"], say(0, "É tudo verdade."))} /> },
    { id: "end", name: "O final", title: "Agora é com você", hint: "Brinque com as corujinhas ou responda.", hello: ["love", "love"], talk: say(1, "Melhor presente!"), free: true,
      body: () => <><div className="gf-acts">{([["Abraço", "hug", "love"], ["Beijo", "kiss", "love"], ["Dança", "dance", "happy"]] as Array<[string, Act, Mood]>).map(([name, act, mood]) => <button key={act} onClick={() => { play(act === "dance" ? "win" : "hoot"); buzz(); party(); react([mood, mood], [act, act], say(1, { hug: "Aperta mais!", kiss: "Mais um!", dance: "Solta o som!" }[act as "hug" | "kiss" | "dance"])); }} type="button">{name}</button>)}</div>
        <h2>Responda para {from}</h2>{["Eu chorei! Amei cada parte.", "Eu te amo. Vem me ver.", "Quero usar os meus vales!"].filter((x) => view.vouchers.length || !x.includes("vales")).map((x) => <a className="gf-alt" href={chat(`${from}, acabei de abrir o seu presente. ${x}`)} key={x} rel="noreferrer" target="_blank">{x}</a>)}
        <h2>Ver uma parte de novo</h2><div className="gf-again">{parts.slice(0, -1).map((p, i) => <button key={p.id} onClick={() => go(i)} type="button">{p.name}</button>)}</div>{onDone ? <button className="gf-go" onClick={onDone} type="button">Quero entregar este presente</button> : null}{make ? <a className="gf-go" href="/presente">Fazer um presente também</a> : null}{view.until ? <small>Este presente fica no ar até {new Date(view.until).toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}.</small> : null}<small>Feito com a Luna, do meuastroia.com.br</small></> },
  ];
  const go = (n: number) => { const p = parts[n]; setAt(n); shy.current = false; window.scrollTo(0, 0); react(ready.includes(p.id) ? ["happy", "happy"] : p.hello, ["jump", ""], ready.includes(p.id) || !p.talk.text ? null : p.talk); setTimeout(() => head.current?.focus({ preventScroll: true }), 60); };
  const tap = () => {
    if (!taps) setSound(startSound());
    if (taps >= 3) return; const n = taps + 1; setTaps(n); play(n < 3 ? "pop" : "win"); buzz(n < 3 ? 20 : [30, 60, 60]);
    if (n === 3) { party(); setTimeout(() => go(0), 1100); }
  };
  const confetti = burst ? <div aria-hidden="true" className="gf-burst" key={burst}>{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ "--x": `${Math.cos(i * 0.9) * (70 + ((i * 37) % 90))}px`, "--y": `${Math.sin(i * 0.9) * (70 + ((i * 53) % 90)) - 60}px`, "--r": `${i * 47}deg` } as React.CSSProperties}><svg viewBox="0 0 100 92"><path d={heart} fill={TINTS[i % 6]} /></svg></i>)}</div> : null;
  const mute = <button className="gf-mute" onClick={() => { if (sound) { stopSound(); setSound(false); } else setSound(startSound()); }} type="button">{sound ? "Desligar som" : "Ligar som"}</button>;

  if (at < 0) return (
    <main className="gf-cover">{confetti}
      {view.example ? <p className="gf-tag">Exemplo ilustrativo</p> : null}
      <h1>{to}, {from} fez um presente para você</h1>
      <div className={`gf-peek ${taps >= 3 ? "gf-out" : ""}`}><Owl act={taps === 1 ? "nope" : taps === 2 ? "jump" : ""} color={view.fromColor} mood={taps >= 3 ? "love" : taps === 2 ? "wow" : taps ? "wink" : "open"} size={150} /></div>
      <button aria-label={`Abrir o presente, toque ${Math.min(taps + 1, 3)} de 3`} className={`gf-box gf-tap${taps}`} onClick={tap} type="button">
        <svg aria-hidden="true" key={taps} viewBox="0 0 200 180"><path d="M24 78h152v92H24z" fill="#ffc21f" /><path d="M84 78h32v92H84z" fill="#e42f6b" /><g className="gf-lid"><path d="M12 48h176v36H12z" fill="#ffe14d" /><path d="M84 48h32v36H84z" fill="#e42f6b" /><path d="M100 46C60 50 36 30 50 14S96 14 100 46zM100 46C140 50 164 30 150 14S104 14 100 46z" fill="none" stroke="#e42f6b" strokeWidth="13" /></g></svg>
        <span>{["Toque para abrir", "Mais forte!", "Só mais uma!", "Abriu!"][taps]}</span>
      </button>
      <small>Tem som e brincadeiras. Dá para desligar o som.</small>
      {onBack ? <button className="gf-txt" onClick={onBack} type="button">Sair da prévia</button> : null}
    </main>
  );
  const part = parts[at], done = ready.includes(part.id), last = at === parts.length - 1;
  const finish = (mood: [Mood, Mood] = ["love", "love"], act: [Act, Act] = ["jump", "jump"], talk?: Talk) => { setReady((old) => (old.includes(part.id) ? old : [...old, part.id])); party(); react(mood, act, talk ?? null); };
  return (
    <main className="gf-gift">{confetti}
      <div className="gf-bar"><button aria-label="Voltar uma parte" className="gf-mute" disabled={!at} onClick={() => go(at - 1)} type="button">{at ? "Voltar" : ""}</button><div aria-label={`Parte ${at + 1} de ${parts.length}`} className="gf-prog" role="img">{parts.map((p, i) => <svg className={i <= at ? "on" : ""} key={p.id} viewBox="0 0 100 92"><path d={heart} /></svg>)}</div>{mute}</div>
      {view.example ? <p className="gf-tag">Exemplo ilustrativo</p> : null}
      {part.alone ? null : <div className={`gf-stage ${pose.act[0] === "kiss" || pose.act[0] === "hug" ? "gf-close" : ""}`}>
        <p className={`gf-bub b${pose.talk?.who ?? 0}`} key={pose.talk?.text ?? ""} role="status">{pose.talk?.text ?? ""}</p>
        {([0, 1] as const).map((k) => <button aria-label={`Fazer cócegas na coruja de ${k ? to : from}`} key={k} onClick={() => poke(k)} type="button"><Owl act={pose.act[k]} color={k ? view.toColor : view.fromColor} flip={k === 1} mood={pose.mood[k]} size={last ? 128 : 92} /></button>)}
      </div>}
      <section key={part.id}><h1 ref={head} tabIndex={-1}>{part.title}</h1>{part.hint && (!done || part.id === "say") ? <p>{part.hint}</p> : null}{part.body(done, finish)}</section>
      {last ? null : <div className="gf-foot">{done || part.free ? <button className="gf-go" onClick={() => go(at + 1)} type="button">Continuar</button> : <button className="gf-txt" onClick={() => go(at + 1)} type="button">Pular esta parte</button>}</div>}
      {onBack ? <button className="gf-txt" onClick={onBack} type="button">Sair da prévia</button> : null}
    </main>
  );
}
