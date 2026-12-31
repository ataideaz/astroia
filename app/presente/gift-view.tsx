"use client";

import { useEffect, useRef, useState } from "react";
import type { GiftView } from "./gift-data";
import Owl from "./owl";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Caixinha de música própria, tocada pelo navegador. */
function useMusic() {
  const [on, setOn] = useState(false);
  const live = useRef<{ ctx: AudioContext; timer: ReturnType<typeof setInterval> } | null>(null);
  const stop = () => { if (live.current) { clearInterval(live.current.timer); void live.current.ctx.close(); live.current = null; } setOn(false); };
  const start = () => {
    if (live.current) return;
    try {
      const ctx = new AudioContext(), out = ctx.createGain();
      out.gain.value = 0.11; out.connect(ctx.destination); void ctx.resume();
      const notes = [60, 67, 72, 76, 74, 72, 67, 64, 57, 64, 69, 72, 71, 69, 64, 60, 65, 69, 72, 77, 76, 72, 69, 65, 55, 62, 67, 71, 74, 71, 67, 62];
      let step = 0, next = ctx.currentTime + 0.1;
      const plan = () => {
        while (next < ctx.currentTime + 1.2) {
          const note = ctx.createOscillator(), vol = ctx.createGain();
          note.type = "triangle"; note.frequency.value = 440 * 2 ** ((notes[step % notes.length] + 3) / 12 - 5);
          vol.gain.setValueAtTime(0.0001, next); vol.gain.exponentialRampToValueAtTime(0.8, next + 0.015); vol.gain.exponentialRampToValueAtTime(0.0001, next + 1.3);
          note.connect(vol).connect(out); note.start(next); note.stop(next + 1.4); next += 0.36; step++;
        }
      };
      plan(); live.current = { ctx, timer: setInterval(plan, 400) }; setOn(true);
    } catch { /* sem som, o presente continua */ }
  };
  useEffect(() => () => { if (live.current) { clearInterval(live.current.timer); void live.current.ctx.close(); live.current = null; } }, []);
  return { on, start, stop };
}

function Scratch({ title, text, tint, onOpen }: { title: string; text: string; tint: string; onOpen: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), [open, setOpen] = useState(false);
  const cells = useRef(new Set<number>());
  useEffect(() => {
    const cv = canvas.current; if (!cv || open) return;
    const paint = () => {
      const w = cv.offsetWidth, h = cv.offsetHeight, k = Math.min(2, window.devicePixelRatio || 1), c = cv.getContext("2d");
      if (!c || !w) return;
      cv.width = w * k; cv.height = h * k; c.scale(k, k); cells.current.clear();
      const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#fff"); g.addColorStop(0.25, tint); g.addColorStop(1, tint);
      c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff55";
      for (let i = 0; i < 26; i++) { c.beginPath(); c.arc((i * 73) % w, (i * 47) % h, 2 + (i % 3), 0, 7); c.fill(); }
    };
    paint(); const watch = new ResizeObserver(paint); watch.observe(cv);
    return () => watch.disconnect();
  }, [open, tint]);
  const finish = () => { if (!open) { setOpen(true); onOpen(); } };
  const rub = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && !e.buttons) return;
    const cv = e.currentTarget, box = cv.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top, c = cv.getContext("2d"); if (!c) return;
    c.globalCompositeOperation = "destination-out"; c.beginPath(); c.arc(x, y, 27, 0, 7); c.fill();
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const cx = Math.floor(((x + a * 18) / box.width) * 12), cy = Math.floor(((y + b * 18) / box.height) * 6); if (cx >= 0 && cx < 12 && cy >= 0 && cy < 6) cells.current.add(cy * 12 + cx); }
    if (cells.current.size > 36) finish();
  };
  return (
    <article className="gf-card gf-scr">
      <h3>{title}</h3>
      <div className="gf-rub"><p aria-hidden={!open}>{text}</p>{open ? null : <canvas onPointerDown={(e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* toque curto */ } rub(e); }} onPointerMove={rub} ref={canvas} />}{open ? null : <span className="gf-hint">Raspe aqui</span>}</div>
      {open ? null : <button className="gf-txt" onClick={finish} type="button">Abrir sem raspar</button>}
    </article>
  );
}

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
      <p className="gf-clock" role="img" aria-label="Contador de tempo juntos">{two(now.getHours())}h {two(now.getMinutes())}min {two(now.getSeconds())}s</p>
      <p className="gf-all">São <b>{all.toLocaleString("pt-BR")}</b> {all === 1 ? "dia" : "dias"} dividindo a mesma história.</p>
    </>
  );
}

function Moon({ angle }: { angle: number }) {
  const lit = (1 - Math.cos((angle * Math.PI) / 180)) / 2, r = 46, wax = angle < 180, rx = Math.abs(1 - 2 * lit) * r;
  // No Brasil (hemisfério sul), a Lua crescente ilumina o lado esquerdo.
  const side = wax ? 0 : 1, inner = lit > 0.5 ? side : 1 - side;
  return <svg aria-hidden="true" height="112" viewBox="0 0 112 112" width="112"><circle cx="56" cy="56" fill="#4b2a5e" r={r} /><path d={`M56 10A${r} ${r} 0 0 ${side} 56 102A${rx} ${r} 0 0 ${inner} 56 10z`} fill="#fff3c4" /><circle cx="56" cy="56" fill="none" r={r + 4} stroke="#ffe14d55" strokeWidth="4" /></svg>;
}

const TINTS = ["#ff8fb3", "#ffc94d", "#7fd9c8", "#b79bff", "#ff9d6b"];

export default function Gift({ view, onBack }: { view: GiftView; onBack?: () => void }) {
  const [opened, setOpened] = useState(false), [photo, setPhoto] = useState(0), [done, setDone] = useState<number[]>([]), [letter, setLetter] = useState(false);
  const music = useMusic(), first = useRef<HTMLHeadingElement>(null);
  const [y, m, d] = view.since.split("-");
  const open = () => { setOpened(true); music.start(); window.scrollTo(0, 0); setTimeout(() => first.current?.focus({ preventScroll: true }), 60); };
  const chat = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
  const pair = <div className="gf-pair"><Owl color={view.fromColor} mood="love" /><Owl color={view.toColor} mood="happy" /></div>;

  if (!opened) return (
    <main className="gf-cover">
      {view.example ? <p className="gf-tag">Exemplo ilustrativo</p> : null}
      <Owl color={view.fromColor} size={150} />
      <h1>{view.to}, {view.from} fez um presente para você</h1>
      <p>Pegue um minutinho só seu.</p>
      <button className="gf-box" aria-label="Abrir o presente" onClick={open} type="button">
        <svg aria-hidden="true" viewBox="0 0 200 180"><path d="M24 78h152v92H24z" fill="#ffc21f" /><path d="M12 48h176v36H12z" fill="#ffe14d" /><path d="M84 48h32v122H84z" fill="#e42f6b" /><path d="M100 46C60 50 36 30 50 14S96 14 100 46zM100 46C140 50 164 30 150 14S104 14 100 46z" fill="none" stroke="#e42f6b" strokeWidth="13" /></svg>
        <span>Toque para abrir</span>
      </button>
      <small>Toca uma musiquinha. Dá para desligar.</small>
      {onBack ? <button className="gf-txt" onClick={onBack} type="button">Voltar</button> : null}
    </main>
  );
  return (
    <main className="gf-gift">
      <div className="gf-bar">{view.example ? <span className="gf-tag">Exemplo ilustrativo</span> : <span />}<button onClick={music.on ? music.stop : music.start} type="button">{music.on ? "Desligar a música" : "Ligar a música"}</button></div>
      <section>{pair}<h1 ref={first} tabIndex={-1}>{view.from} e {view.to}</h1><p>Juntos há</p><Together since={view.since} /></section>

      <section className="gf-card gf-night"><Moon angle={view.sky.moon} /><h2>O céu daquele dia</h2><p>Em {d}/{m}/{y}, a noite era de <b>{view.sky.name}</b>. {view.sky.line}</p>{view.sky.fullMoons > 0 ? <p>De lá para cá, {view.sky.fullMoons === 1 ? "uma Lua cheia já passou" : <><b>{view.sky.fullMoons}</b> Luas cheias já passaram</>} por vocês.</p> : null}</section>

      {view.photos.length ? <section><h2>Vocês</h2><button aria-label={view.photos.length > 1 ? `Foto ${photo + 1} de ${view.photos.length}. Tocar para ver a próxima` : "Foto de vocês"} className="gf-photos" onClick={() => setPhoto((photo + 1) % view.photos.length)} type="button">{view.photos.map((src, i) => { const at = (i - photo + view.photos.length) % view.photos.length; return <img alt="" key={i} src={src} style={{ zIndex: 9 - at, transform: `rotate(${[-2, 4, -6, 7][at]}deg) translateY(${at * 5}px)` }} />; })}</button>{view.photos.length > 1 ? <p>Toque na foto para ver a próxima.</p> : null}</section> : null}

      <section><h2>O que {view.from} quer te contar</h2><p>Raspe com calma, uma de cada vez.</p>{view.cards.map((card, i) => <Scratch key={card.title} onOpen={() => { if (!still()) navigator.vibrate?.(20); }} text={card.text} tint={TINTS[i % 5]} title={card.title} />)}</section>

      <section><h2>Você em 3 palavras, para {view.from}</h2><div className="gf-words">{view.words.map((w, i) => <span key={w} style={{ background: TINTS[(i + 1) % 5] }}>{w}</span>)}</div></section>

      <section className="gf-card gf-read"><h2>O que os signos dizem de vocês</h2><p className="gf-type">{view.pair.type}</p><p>{view.pair.lead}</p><div dangerouslySetInnerHTML={{ __html: view.pair.love }} /><h3>Os meses mais de vocês em 2027</h3><div className="gf-words">{view.pair.months.map((x, i) => <span key={x} style={{ background: TINTS[i] }}>{x}</span>)}</div><h3>Para fazerem juntos</h3><ul>{view.pair.ideas.map((x) => <li key={x}>{x}</li>)}</ul></section>

      {view.vouchers.length ? <section><h2>Seus vales</h2><p>Toque quando quiser usar. {view.from} vai ter que cumprir.</p>{view.vouchers.map((x, i) => <a className="gf-vale" href={chat(`${view.from}, quero usar o meu vale: ${x}!`)} key={x} onClick={() => setDone([...done, i])} rel="noreferrer" target="_blank"><small>Vale</small><b>{x}</b><span>{done.includes(i) ? "Pedido aberto no WhatsApp" : "Quero usar"}</span></a>)}</section> : null}

      <section><h2>Falta uma coisa</h2>{letter ? <div className="gf-letter"><p>{view.letter}</p><b>{view.from}</b></div> : <button className="gf-env" onClick={() => setLetter(true)} type="button"><svg aria-hidden="true" viewBox="0 0 220 150"><path d="M6 10h208v134H6z" fill="#fff6e6" /><path d="M6 144l80-72h48l80 72z" fill="#ffe3bd" /><path d="M6 10l104 84L214 10z" fill="#ffd0dd" /><path d="M110 98q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27z" fill="#e42f6b" /></svg><span>Abrir a carta de {view.from}</span></button>}</section>

      {letter ? <section className="gf-end">{pair}<a className="gf-go" href={chat(`${view.from}, acabei de abrir o seu presente. `)} rel="noreferrer" target="_blank">Responder para {view.from}</a>{onBack ? <button className="gf-txt" onClick={onBack} type="button">Voltar</button> : null}<small>Feito com a Luna, do meuastroia.com.br</small></section> : null}
    </main>
  );
}
