// Sons feitos na hora pelo navegador: a caixinha de música e os efeitos das brincadeiras.
let ctx: AudioContext | null = null, timer: ReturnType<typeof setInterval> | undefined;
const NOTES = [60, 67, 72, 76, 74, 72, 67, 64, 57, 64, 69, 72, 71, 69, 64, 60, 65, 69, 72, 77, 76, 72, 69, 65, 55, 62, 67, 71, 74, 71, 67, 62];

function tone(note: number, at: number, long: number, loud: number, type: OscillatorType = "triangle", slide = 0) {
  if (!ctx) return;
  const osc = ctx.createOscillator(), vol = ctx.createGain(), hz = 440 * 2 ** ((note - 69) / 12);
  osc.type = type; osc.frequency.setValueAtTime(hz, at); if (slide) osc.frequency.exponentialRampToValueAtTime(hz * slide, at + long);
  vol.gain.setValueAtTime(0.0001, at); vol.gain.exponentialRampToValueAtTime(loud, at + 0.012); vol.gain.exponentialRampToValueAtTime(0.0001, at + long);
  osc.connect(vol).connect(ctx.destination); osc.start(at); osc.stop(at + long + 0.05);
}
export function startSound() {
  if (ctx) return true;
  try {
    ctx = new AudioContext(); void ctx.resume();
    let step = 0, next = ctx.currentTime + 0.1;
    const plan = () => { while (ctx && next < ctx.currentTime + 1.2) { tone(NOTES[step % NOTES.length], next, 1.3, 0.07); next += 0.36; step++; } };
    plan(); timer = setInterval(plan, 400); return true;
  } catch { ctx = null; return false; }
}
export function stopSound() { clearInterval(timer); void ctx?.close(); ctx = null; }
/** Efeitos curtos: só tocam com o som ligado. */
export function play(kind: "pop" | "star" | "win" | "hoot" | "tear" | "no" | "tick", step = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + 0.01;
  if (kind === "pop") tone(74, t, 0.12, 0.25, "sine", 2.2);
  if (kind === "star") tone([72, 74, 76, 79, 81, 84, 86, 88][step % 8], t, 0.5, 0.2, "sine");
  if (kind === "win") [72, 76, 79, 84].forEach((n, i) => tone(n, t + i * 0.09, 0.55, 0.2));
  if (kind === "hoot") { tone(58, t, 0.16, 0.28, "sine", 0.9); tone(60, t + 0.2, 0.32, 0.28, "sine", 0.82); }
  if (kind === "tear") for (let i = 0; i < 6; i++) tone(50 + i * 3, t + i * 0.025, 0.05, 0.1, "square");
  if (kind === "no") tone(55, t, 0.22, 0.2, "sine", 0.75);
  if (kind === "tick") tone(90, t, 0.04, 0.12, "square");
}
