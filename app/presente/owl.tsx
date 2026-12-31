import type { Color } from "./gift-data";

const TINT: Record<Color, [string, string, string]> = { teal: ["#5be3cd", "#148f8a", "#0f7a78"], pink: ["#ffc2d9", "#d9487f", "#b83a70"], blue: ["#8fc4ff", "#2f63c4", "#2456ab"], gold: ["#ffe08a", "#d98a1c", "#b36a0c"] };
/** A coruja do AstroIA em quatro cores. */
export default function Owl({ color, mood = "open", size = 110 }: { color: Color; mood?: "open" | "happy" | "love"; size?: number }) {
  const [light, main, dark] = TINT[color], id = `ow-${color}`;
  return (
    <svg aria-hidden="true" className="gf-owl" height={size * 1.06} viewBox="0 0 200 212" width={size}>
      <defs><linearGradient id={id} x1=".2" x2=".8" y2="1"><stop stopColor={light} /><stop offset="1" stopColor={main} /></linearGradient></defs>
      <path d="M40 98Q6 132 24 180Q56 168 60 112zM160 98Q194 132 176 180Q144 168 140 112z" fill={dark} />
      <path d="M42 60L32 6L88 32zM158 60L168 6L112 32z" fill={main} stroke={main} strokeLinejoin="round" strokeWidth="6" />
      <path d="M100 24C160 24 172 80 168 130C164 178 136 196 100 196C64 196 36 178 32 130C28 80 40 24 100 24z" fill={`url(#${id})`} />
      <ellipse cx="100" cy="158" fill="#ffe9c9" rx="44" ry="36" />
      <path d="M72 142q9 11 18 0M91 142q9 11 18 0M110 142q9 11 18 0M81 160q9 11 18 0M101 160q9 11 18 0" fill="none" stroke="#e8a35c" strokeLinecap="round" strokeWidth="4" />
      <path d="M100 32l4 9 10 1-7.5 6.5 2.500 9.500-9-5-9 5 2.500-9.500L86 42l10-1z" fill="#ffe14d" />
      <g className="gf-eyes">
        {[67, 133].map((x) => <circle cx={x} cy="86" fill="#fff" key={x} r="31" stroke="#ffcf33" strokeWidth="7" />)}
        {mood === "open" ? [67, 133].map((x) => <g key={x}><circle cx={x} cy="86" fill="#3a0a32" r="17" /><circle cx={x - 6} cy="79" fill="#fff" r="6" /></g>) : null}
        {mood === "happy" ? <path d="M50 92q17-22 34 0M116 92q17-22 34 0" fill="none" stroke="#3a0a32" strokeLinecap="round" strokeWidth="8" /> : null}
        {mood === "love" ? <path d="M67 103q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27zM133 103q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27z" fill="#ff3d74" /> : null}
      </g>
      <path d="M100 96l-12 9 12 20 12-20z" fill="#ff8a3d" />
      {mood === "open" ? null : <g fill="#ff6f9c" opacity=".6"><ellipse cx="42" cy="122" rx="12" ry="7" /><ellipse cx="158" cy="122" rx="12" ry="7" /></g>}
      <path d="M72 198v8M84 198v8M116 198v8M128 198v8" stroke="#ff8a3d" strokeLinecap="round" strokeWidth="8" />
    </svg>
  );
}
