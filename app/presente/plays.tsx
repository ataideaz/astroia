"use client";

// As brincadeiras do presente. Cada uma avisa quando termina (onDone) e já abre pronta se foi feita antes (done).
import { useEffect, useRef, useState } from "react";
import Owl from "./owl";
import { play } from "./sound";
import type { Color } from "./gift-data";

export const TINTS = ["#ff8fb3", "#ffc94d", "#7fd9c8", "#b79bff", "#ff9d6b", "#8fc4ff"];
export const buzz = (ms: number | number[] = 18) => { try { navigator.vibrate?.(ms); } catch { /* aparelho sem vibração */ } };
type Play = { done: boolean; onDone: () => void };

/** Arrastar uma coruja até a outra. */
export function Meet({ done, onDone, a, b, names }: Play & { a: Color; b: Color; names: [string, string] }) {
  const box = useRef<HTMLDivElement>(null), grab = useRef<number | null>(null), [x, setX] = useState(0), [met, setMet] = useState(done);
  const reach = () => Math.max(60, (box.current?.clientWidth ?? 320) - 200);
  const meet = () => { if (met) return; grab.current = null; setMet(true); play("hoot"); buzz([20, 60, 40]); onDone(); };
  const move = (to: number) => { const v = Math.max(0, Math.min(reach(), to)); setX(v); if (v >= reach() - 14) meet(); };
  if (met) return <div className="gf-meet gf-met"><Owl act="kiss" color={a} mood="love" size={128} /><Owl act="kiss" color={b} flip mood="love" size={128} /></div>;
  return (
    <div className="gf-meet" ref={box}>
      <span className="gf-trail" />
      <button aria-label={`Levar ${names[0]} até ${names[1]}`} className="gf-drag" onClick={(e) => { if (e.detail === 0) meet(); }} onPointerDown={(e) => { grab.current = e.clientX - x; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (grab.current !== null) move(e.clientX - grab.current); }} onPointerUp={() => { grab.current = null; }} onPointerCancel={() => { grab.current = null; }} style={{ transform: `translateX(${x}px)` }} type="button"><Owl act={x ? "flap" : "nod"} color={a} mood={x > 40 ? "love" : "open"} size={104} /></button>
      <Owl act={x > 40 ? "jump" : ""} color={b} flip mood={x > 40 ? "wow" : "open"} size={104} />
    </div>
  );
}

const STARS = [[150, 218], [82, 152], [48, 88], [92, 44], [150, 84], [208, 44], [252, 88], [218, 152]];
/** Ligar as estrelas: o desenho vira um coração. */
export function Stars({ done, onDone }: Play) {
  const [lit, setLit] = useState(done ? STARS.length : 0), now = useRef(lit), down = useRef(false);
  const light = () => { if (now.current >= STARS.length) return; now.current++; setLit(now.current); play("star", now.current - 1); buzz(12); if (now.current === STARS.length) { play("win"); onDone(); } };
  const at = (e: React.PointerEvent<SVGSVGElement>, tap = false) => {
    if (!tap && !down.current) return;
    const box = e.currentTarget.getBoundingClientRect(), x = ((e.clientX - box.left) / box.width) * 300, y = ((e.clientY - box.top) / box.height) * 250, star = STARS[now.current];
    if (star && Math.hypot(star[0] - x, star[1] - y) < 30) light();
  };
  const all = lit === STARS.length, path = STARS.slice(0, lit).map((s) => s.join(" ")).join("L");
  return (
    <>
      <svg aria-label={all ? "As estrelas formaram um coração" : "Céu com 8 estrelas para ligar"} className={`gf-stars ${all ? "gf-lit" : ""}`} onPointerDown={(e) => { down.current = true; e.currentTarget.setPointerCapture(e.pointerId); at(e, true); }} onPointerMove={at} onPointerUp={() => { down.current = false; }} onPointerCancel={() => { down.current = false; }} role="img" viewBox="0 0 300 250">
        {Array.from({ length: 26 }, (_, i) => <circle cx={(i * 97) % 300} cy={(i * 61) % 250} fill="#fff" key={i} opacity=".45" r={0.8 + (i % 3) * 0.5} />)}
        {lit > 1 ? <path d={`M${path}${all ? "z" : ""}`} fill={all ? "#ff3d7455" : "none"} stroke="#ffe14d" strokeLinejoin="round" strokeWidth="3" /> : null}
        {STARS.map(([x, y], i) => <g className={i === lit ? "gf-next" : ""} key={i}><circle cx={x} cy={y} fill={i < lit ? "#ffe14d" : "#ffffff30"} r={i < lit ? 9 : 14} stroke={i === lit ? "#ffe14d" : "none"} strokeWidth="3" />{i >= lit ? <text fill="#fff" fontSize="14" fontWeight="800" textAnchor="middle" x={x} y={y + 5}>{i + 1}</text> : null}</g>)}
      </svg>
      {all ? null : <button className="gf-txt" onClick={() => { while (now.current < STARS.length) light(); }} type="button">Ligar todas</button>}
    </>
  );
}

const MIX = [3, 0, 5, 2, 1, 4], GOAL = [0, 1, 2, 3, 4, 5];
/** Montar a foto: arrastar uma peça sobre a outra, ou tocar em duas. */
export function Puzzle({ done, onDone, src }: Play & { src: string }) {
  const [order, setOrder] = useState(done ? GOAL : MIX), [pick, setPick] = useState(-1), [drag, setDrag] = useState<{ i: number; x: number; y: number; dx: number; dy: number } | null>(null);
  const dragged = useRef(false), over = order.every((v, i) => v === i);
  const swap = (a: number, b: number) => { const next = [...order]; [next[a], next[b]] = [next[b], next[a]]; setOrder(next); setPick(-1); play("pop"); buzz(); if (next.every((v, i) => v === i)) { play("win"); onDone(); } };
  const up = (e: React.PointerEvent) => {
    if (!drag) return;
    const hit = document.elementsFromPoint(e.clientX, e.clientY).map((el) => (el as HTMLElement).closest?.<HTMLElement>("[data-at]")?.dataset.at).find((v) => v !== undefined && Number(v) !== drag.i);
    // O navegador ainda manda um clique depois de arrastar: ele não pode escolher a peça.
    dragged.current = Math.hypot(drag.dx, drag.dy) > 14;
    if (dragged.current && hit !== undefined) swap(drag.i, Number(hit));
    setDrag(null);
  };
  return (
    <>
      <div className={`gf-puz ${over ? "gf-ok" : ""}`}>{order.map((piece, i) => (
        <button aria-label={`Peça ${piece + 1}, no lugar ${i + 1}`} aria-pressed={pick === i} data-at={i} disabled={over} key={piece} onClick={() => { if (dragged.current) { dragged.current = false; return; } if (pick < 0) setPick(i); else if (pick === i) setPick(-1); else swap(pick, i); }}
          onPointerDown={(e) => { dragged.current = false; setDrag({ i, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }); }} onPointerMove={(e) => { if (drag?.i === i) setDrag({ ...drag, dx: e.clientX - drag.x, dy: e.clientY - drag.y }); }} onPointerUp={up} onPointerCancel={() => setDrag(null)}
          style={drag?.i === i ? { transform: `translate(${drag.dx}px,${drag.dy}px) scale(1.04)`, zIndex: 3 } : undefined} type="button"><img alt="" draggable={false} src={src} style={{ left: `${-(piece % 2) * 100}%`, top: `${-Math.floor(piece / 2) * 100}%` }} /></button>))}
      </div>
      {over ? null : <button className="gf-txt" onClick={() => { setOrder(GOAL); onDone(); }} type="button">Montar para mim</button>}
    </>
  );
}

export function Scratch({ title, text, tint, open, onOpen, onRub }: { title: string; text: string; tint: string; open: boolean; onOpen: () => void; onRub: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null), cells = useRef(new Set<number>());
  useEffect(() => {
    const cv = canvas.current; if (!cv || open) return;
    const paint = () => {
      const w = cv.offsetWidth, h = cv.offsetHeight, k = Math.min(2, window.devicePixelRatio || 1), c = cv.getContext("2d");
      if (!c || !w) return;
      cv.width = w * k; cv.height = h * k; c.scale(k, k); cells.current.clear();
      const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#fff"); g.addColorStop(0.25, tint); g.addColorStop(1, tint);
      c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff66"; c.font = "22px sans-serif";
      for (let i = 0; i < 18; i++) { const x = (i * 73) % w, y = (i * 47) % h; c.beginPath(); c.moveTo(x, y + 9); c.bezierCurveTo(x - 14, y - 2, x - 5, y - 11, x, y - 3); c.bezierCurveTo(x + 5, y - 11, x + 14, y - 2, x, y + 9); c.fill(); }
    };
    paint(); const watch = new ResizeObserver(paint); watch.observe(cv);
    return () => watch.disconnect();
  }, [open, tint]);
  const rub = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && !e.buttons) return;
    const cv = e.currentTarget, box = cv.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top, c = cv.getContext("2d"); if (!c) return;
    c.globalCompositeOperation = "destination-out"; c.beginPath(); c.arc(x, y, 27, 0, 7); c.fill(); onRub();
    const before = cells.current.size;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const cx = Math.floor(((x + a * 18) / box.width) * 12), cy = Math.floor(((y + b * 18) / box.height) * 6); if (cx >= 0 && cx < 12 && cy >= 0 && cy < 6) cells.current.add(cy * 12 + cx); }
    if (cells.current.size > before) play("tick");
    if (cells.current.size > 36) onOpen();
  };
  return (
    <article className="gf-card gf-scr">
      <h3>{title}</h3>
      <div className="gf-rub"><p aria-hidden={!open}>{text}</p>{open ? null : <canvas onPointerDown={(e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* toque curto */ } rub(e); }} onPointerMove={rub} ref={canvas} />}{open ? null : <span className="gf-hint">Raspe aqui</span>}</div>
      {open ? null : <button className="gf-txt" onClick={onOpen} type="button">Abrir sem raspar</button>}
    </article>
  );
}

/** Estourar os balões: dentro de cada um tem uma palavra. */
export function Balloons({ done, onDone, words, onPop }: Play & { words: string[]; onPop: () => void }) {
  const [out, setOut] = useState<number[]>(done ? words.map((_, i) => i) : []);
  const pop = (i: number) => { if (out.includes(i)) return; const next = [...out, i]; setOut(next); play("pop"); buzz(); onPop(); if (next.length === words.length) { play("win"); onDone(); } };
  return <div className="gf-sky3">{words.map((w, i) => out.includes(i) ? <b className="gf-word" key={w} style={{ background: TINTS[i + 1] }}>{w}</b> : <button aria-label={`Estourar o balão ${i + 1}`} className="gf-bal" key={w} onClick={() => pop(i)} style={{ animationDelay: `${-i * 0.9}s` }} type="button"><svg aria-hidden="true" viewBox="0 0 100 170"><path d="M50 124q-14 20 2 44" fill="none" stroke="#fff" strokeWidth="2" /><path d="M50 6c30 0 44 24 44 50S72 116 50 116 6 82 6 56 20 6 50 6z" fill={TINTS[i + 1]} /><path d="M42 126l8-12 8 12z" fill={TINTS[i + 1]} /><ellipse cx="32" cy="38" fill="#fff" opacity=".6" rx="8" ry="14" transform="rotate(24 32 38)" /></svg></button>)}</div>;
}

/** Roleta: sorteia o próximo programa a dois. */
export function Wheel({ onDone, ideas, onResult }: { onDone: () => void; ideas: string[]; onResult: (idea: string) => void }) {
  const [turn, setTurn] = useState(0), [spin, setSpin] = useState(false), timers = useRef<ReturnType<typeof setTimeout>[]>([]), from = useRef<number | null>(null);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const n = ideas.length, part = 360 / n;
  const go = () => {
    if (spin) return;
    const pick = Math.floor(Math.random() * n), quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSpin(true); setTurn(Math.ceil(turn / 360) * 360 + 360 * 5 - (pick * part + part / 2));
    timers.current = quick ? [] : Array.from({ length: 18 }, (_, i) => setTimeout(() => play("tick"), 3000 * (i / 18) ** 2.2));
    timers.current.push(setTimeout(() => { setSpin(false); play("win"); buzz([20, 50, 30]); onResult(ideas[pick]); onDone(); }, quick ? 50 : 3200));
  };
  return (
    <button aria-label="Girar a roleta" className="gf-wheel" onClick={go} onPointerDown={(e) => { from.current = e.clientY + e.clientX; }} onPointerUp={(e) => { if (from.current !== null && Math.abs(e.clientY + e.clientX - from.current) > 24) go(); from.current = null; }} type="button">
      <i /><span style={{ transform: `rotate(${turn}deg)`, background: `conic-gradient(${ideas.map((_, i) => `${TINTS[i % 6]} ${i * part}deg ${(i + 1) * part}deg`).join(",")})` }}>{ideas.map((_, i) => <b key={i} style={{ transform: `rotate(${i * part + part / 2}deg)` }}><em>{i + 1}</em></b>)}</span><strong>{spin ? "" : "Girar"}</strong>
    </button>
  );
}

/** Vale com canhoto: puxar para o lado destaca o papel. */
export function Ticket({ text, torn, onTear, href }: { text: string; torn: boolean; onTear: () => void; href: string }) {
  const [dx, setDx] = useState(0), from = useRef<number | null>(null);
  const tear = () => { if (torn) return; from.current = null; play("tear"); buzz([10, 20, 10, 20]); onTear(); };
  return (
    <div className={`gf-tick ${torn ? "gf-torn" : ""}`}>
      <div><small>Vale</small><b>{text}</b>{torn ? <a href={href} rel="noreferrer" target="_blank">Usar agora no WhatsApp</a> : <span>Puxe o canhoto para o lado</span>}</div>
      {torn ? null : <button aria-label={`Destacar o vale: ${text}`} onClick={(e) => { if (e.detail === 0) tear(); }} onPointerDown={(e) => { from.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (from.current === null) return; const v = Math.max(-6, Math.min(70, e.clientX - from.current)); setDx(v); if (v > 38) tear(); }} onPointerUp={() => { from.current = null; setDx(0); }} onPointerCancel={() => { from.current = null; setDx(0); }} style={{ transform: `translateX(${dx}px) rotate(${dx / 5}deg)` }} type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg></button>}
    </div>
  );
}

/** Segurar o coração até encher abre a carta. */
export function Hold({ onDone, onBeat }: { onDone: () => void; onBeat: (on: boolean) => void }) {
  const [full, setFull] = useState(0), value = useRef(0), timer = useRef<ReturnType<typeof setInterval>>(undefined), over = useRef(false);
  useEffect(() => () => clearInterval(timer.current), []);
  const run = (step: number) => {
    clearInterval(timer.current); if (over.current) return; onBeat(step > 0);
    timer.current = setInterval(() => {
      value.current = Math.max(0, Math.min(100, value.current + step)); setFull(value.current);
      if (step > 0 && Math.round(value.current) % 24 === 0) { play("star", Math.round(value.current / 14)); buzz(25); }
      if (value.current >= 100) { over.current = true; clearInterval(timer.current); play("win"); onDone(); } else if (!value.current) clearInterval(timer.current);
    }, 50);
  };
  return (
    <>
      <button aria-label="Segurar o coração para abrir a carta" className={`gf-hold ${full ? "gf-on" : ""}`} onClick={(e) => { if (e.detail === 0) onDone(); }} onContextMenu={(e) => e.preventDefault()} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); run(3); }} onPointerUp={() => run(-5)} onPointerCancel={() => run(-5)} type="button">
        <svg aria-hidden="true" viewBox="0 0 100 92"><defs><clipPath id="gf-h"><path d="M50 90C10 62 2 44 4 28C8 4 38 0 50 22C62 0 92 4 96 28C98 44 90 62 50 90z" /></clipPath></defs><g clipPath="url(#gf-h)"><path d="M0 0h100v92H0z" fill="#fff6e6" /><rect fill="#ff3d74" height="92" width="100" y={92 - full * 0.92} /></g></svg><span>{full ? "Continue segurando" : "Segure o coração"}</span>
      </button>
      <button className="gf-txt" onClick={onDone} type="button">Abrir sem segurar</button>
    </>
  );
}
