// Céu, coruja e telas de desenho. O jogo (game.js) preenche o resto.
export const MARKUP = `<svg class="sky" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#5a1248"/><stop offset=".55" stop-color="#c4265f"/><stop offset="1" stop-color="#e8573f"/></linearGradient></defs>
<path fill="url(#g)" d="M-400 0h1200v800h-1200z"/><g id="st" fill="#fff6e6"></g>
<path class="hl" d="M-400 700Q-150 610 60 690T420 660T800 690V800H-400z" fill="#a51c55"/><path class="hl" d="M-400 750Q-60 690 160 742T560 725T800 750V800H-400z" fill="#6b1246"/>
</svg>
<div class="app">
<header><b>AstroIA</b><div class="dots" id="dots" role="img"></div><button id="snd" aria-label="Som ligado"></button></header>
<div class="guide"><button class="owl" id="owl" aria-label="Luna, a coruja do AstroIA"><svg viewBox="0 0 200 212" aria-hidden="true">
<defs><linearGradient id="ow" x1=".2" x2=".8" y2="1"><stop stop-color="#5be3cd"/><stop offset="1" stop-color="#148f8a"/></linearGradient><radialGradient id="hi" cx=".34" cy=".2" r=".62"><stop stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="ey" cx=".4" cy=".34" r=".7"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#b9c4dd"/></radialGradient><radialGradient id="be" cx=".42" cy=".25" r=".8"><stop stop-color="#fff"/><stop offset="1" stop-color="#f0bf86"/></radialGradient><clipPath id="oc"><path d="M100 24C160 24 172 80 168 130C164 178 136 196 100 196C64 196 36 178 32 130C28 80 40 24 100 24z"/></clipPath></defs>
<ellipse cx="100" cy="206" rx="62" ry="8" fill="#3a0a32" opacity=".45"/><g class="ob"><path class="wg wl" d="M40 98Q6 132 24 180Q56 168 60 112z" fill="#0f7a78"/><path class="wg wr" d="M160 98Q194 132 176 180Q144 168 140 112z" fill="#0c6668"/>
<path d="M42 60L32 6L88 32zM158 60L168 6L112 32z" fill="#22a99f" stroke="#22a99f" stroke-width="6" stroke-linejoin="round"/>
<path d="M100 24C160 24 172 80 168 130C164 178 136 196 100 196C64 196 36 178 32 130C28 80 40 24 100 24z" fill="url(#ow)"/>
<g clip-path="url(#oc)"><path d="M182 30Q152 160 70 206H190z" fill="#0b5f63" opacity=".35"/><path d="M20 10h160v190H20z" fill="url(#hi)"/><ellipse cx="100" cy="164" rx="46" ry="44" fill="url(#be)"/><path d="M72 142q9 11 18 0M91 142q9 11 18 0M110 142q9 11 18 0M81 160q9 11 18 0M101 160q9 11 18 0M91 178q9 11 18 0" fill="none" stroke="#e8a35c" stroke-width="4" stroke-linecap="round"/></g>
<path d="M100 32l4 9 10 1-7.500 6.500 2.500 9.500-9-5-9 5 2.500-9.500L86 42l10-1z" fill="#ffe14d"/>
<g class="eye"><circle cx="67" cy="86" r="31" fill="url(#ey)" stroke="#ffcf33" stroke-width="7"/><g class="pu"><circle cx="67" cy="86" r="17" fill="#3a0a32"/><circle cx="61" cy="79" r="6" fill="#fff"/></g></g>
<g class="eye eye2"><circle cx="133" cy="86" r="31" fill="url(#ey)" stroke="#ffcf33" stroke-width="7"/><g class="pu"><circle cx="133" cy="86" r="17" fill="#3a0a32"/><circle cx="127" cy="79" r="6" fill="#fff"/></g></g>
<path d="M100 96l-12 9 12 20 12-20z" fill="#ff8a3d"/><path d="M100 96l12 9-12 20z" fill="#d9601a"/>
<path d="M66 198v7M77 198v9M88 198v7M112 198v7M123 198v9M134 198v7" stroke="#ff8a3d" stroke-width="8" stroke-linecap="round"/><g class="x x-ch" fill="#ff6f9c" opacity=".55"><ellipse cx="44" cy="120" rx="12" ry="7"/><ellipse cx="156" cy="120" rx="12" ry="7"/></g>
<g class="x x-ht"><path d="M67 103q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27z" fill="#ff3d74"/><path d="M133 103q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27z" fill="#ff3d74"/></g><g class="x x-st"><path d="M67 66l5.500 13 14 1-11 9 4 14-12.500-8-12.500 8 4-14-11-9 14-1z" fill="#ffc21f" stroke="#a8650a" stroke-width="2"/><path d="M133 66l5.500 13 14 1-11 9 4 14-12.500-8-12.500 8 4-14-11-9 14-1z" fill="#ffc21f" stroke="#a8650a" stroke-width="2"/></g>
<g class="x x-arc"><circle cx="67" cy="86" r="31" fill="#fff6e6" stroke="#ffcf33" stroke-width="7"/><circle cx="133" cy="86" r="31" fill="#fff6e6" stroke="#ffcf33" stroke-width="7"/><path d="M50 92q17-22 34 0M116 92q17-22 34 0" fill="none" stroke="#3a0a32" stroke-width="8" stroke-linecap="round"/></g>
<g class="x x-wk"><circle cx="133" cy="86" r="31" fill="#fff6e6" stroke="#ffcf33" stroke-width="7"/><path d="M116 88q17 12 34 0" fill="none" stroke="#3a0a32" stroke-width="8" stroke-linecap="round"/></g>
<path class="x x-lid" d="M36 86a31 31 0 0 1 62 0q-31-12-62 0zM102 86a31 31 0 0 1 62 0q-31-12-62 0z" fill="#148f8a"/>
<path class="x x-br" d="M42 42q20-14 44-2M114 34q24-10 44 8" fill="none" stroke="#0b5f63" stroke-width="7" stroke-linecap="round"/>
<g class="x x-bo"><ellipse cx="100" cy="124" rx="11" ry="13" fill="#7a1244"/><path d="M100 94l-14 12h28z" fill="#ff8a3d"/></g>
<path class="x x-lash" d="M40 66l-11-9M50 57l-6-12M160 66l11-9M150 57l6-12" stroke="#3a0a32" stroke-width="5" stroke-linecap="round"/>
<g class="x x-bow"><path d="M100 30L68 14v34zM100 30l32-16v34z" fill="#ff5c8a" stroke="#b81f56" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="30" r="8" fill="#ffe14d"/></g>
<g class="x x-tie"><path d="M100 140l-28-14v28zM100 140l28-14v28z" fill="#e42f6b" stroke="#7a1244" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="140" r="7" fill="#ffe14d"/></g>
<g class="x x-env"><rect x="66" y="142" width="68" height="46" rx="6" fill="#fff" stroke="#3a0a32" stroke-width="4"/><path d="M68 146l32 24 32-24" fill="none" stroke="#3a0a32" stroke-width="4"/><path d="M100 184q-13-9-11-15q4-6 11 0q7-6 11 0q2 6-11 15z" fill="#e42f6b"/></g>
<g class="x x-lupa"><path d="M160 178l16 24" stroke="#7a1244" stroke-width="11" stroke-linecap="round"/><circle cx="146" cy="156" r="27" fill="#bff3ff" fill-opacity=".75" stroke="#ffcf33" stroke-width="7"/><path d="M130 150q5-12 17-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
<g class="x x-hat"><path d="M100-46L52 42q48 18 96 0z" fill="#5a2a9c"/><path d="M36 44q64 26 128 0l-10-13q-54 20-108 0z" fill="#7b46c9"/><path d="M96-6l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffe14d"/><circle cx="118" cy="26" r="5" fill="#ffe14d"/></g>
<g class="x x-cone"><path d="M100-34L70 38q30 12 60 0z" fill="#ff5c8a"/><path d="M89-7l24 11M80 14l42 17" stroke="#ffe14d" stroke-width="7"/><circle cx="100" cy="-36" r="10" fill="#4fe0c0"/></g>
<g class="x x-sun"><path d="M32 70h136l-4 22q-6 26-32 26-24 0-29-28h-6q-5 28-29 28-26 0-32-26z" fill="#2a0724"/><path d="M46 78l18 0-16 22zM116 78h18l-16 22z" fill="#fff" opacity=".35"/></g>
<g class="x x-oc" fill="none" stroke="#3a0a32" stroke-width="6"><circle cx="67" cy="86" r="33"/><circle cx="133" cy="86" r="33"/><path d="M34 80l-10-8M166 80l10-8"/></g>
<path class="x x-cr" d="M62 36l-8-46 27 20 19-32 19 32 27-20-8 46q-38 12-76 0z" fill="#ffd84d" stroke="#a8650a" stroke-width="4" stroke-linejoin="round"/></g></svg></button><div class="owl mate" id="mate" hidden><svg viewBox="0 0 200 212" aria-hidden="true">
<defs><linearGradient id="om" x1=".2" x2=".8" y2="1"><stop class="c1"/><stop class="c2" offset="1"/></linearGradient></defs>
<ellipse cx="100" cy="206" rx="62" ry="8" fill="#3a0a32" opacity=".45"/><g class="ob"><path class="wg wl" d="M40 98Q6 132 24 180Q56 168 60 112z" fill="var(--o4)"/><path class="wg wr" d="M160 98Q194 132 176 180Q144 168 140 112z" fill="var(--o4)"/>
<path d="M42 60L32 6L88 32zM158 60L168 6L112 32z" fill="var(--o3)" stroke="var(--o3)" stroke-width="6" stroke-linejoin="round"/>
<path d="M100 24C160 24 172 80 168 130C164 178 136 196 100 196C64 196 36 178 32 130C28 80 40 24 100 24z" fill="url(#om)"/>
<g clip-path="url(#oc)"><path d="M182 30Q152 160 70 206H190z" fill="#0b5f63" opacity=".35"/><path d="M20 10h160v190H20z" fill="url(#hi)"/><ellipse cx="100" cy="164" rx="46" ry="44" fill="url(#be)"/><path d="M72 142q9 11 18 0M91 142q9 11 18 0M110 142q9 11 18 0M81 160q9 11 18 0M101 160q9 11 18 0M91 178q9 11 18 0" fill="none" stroke="#e8a35c" stroke-width="4" stroke-linecap="round"/></g>

<g class="eye"><circle cx="67" cy="86" r="31" fill="url(#ey)" stroke="#ffcf33" stroke-width="7"/><g class="pu"><circle cx="67" cy="86" r="17" fill="#3a0a32"/><circle cx="61" cy="79" r="6" fill="#fff"/></g></g>
<g class="eye eye2"><circle cx="133" cy="86" r="31" fill="url(#ey)" stroke="#ffcf33" stroke-width="7"/><g class="pu"><circle cx="133" cy="86" r="17" fill="#3a0a32"/><circle cx="127" cy="79" r="6" fill="#fff"/></g></g>
<path d="M100 96l-12 9 12 20 12-20z" fill="#ff8a3d"/><path d="M100 96l12 9-12 20z" fill="#d9601a"/>
<path d="M66 198v7M77 198v9M88 198v7M112 198v7M123 198v9M134 198v7" stroke="#ff8a3d" stroke-width="8" stroke-linecap="round"/><g class="x x-ch" fill="#ff6f9c" opacity=".55"><ellipse cx="44" cy="120" rx="12" ry="7"/><ellipse cx="156" cy="120" rx="12" ry="7"/></g>
<g class="x x-ht"><path d="M67 103q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27z" fill="#ff3d74"/><path d="M133 103q-22-15-19-27q5-12 19-1q14-11 19 1q3 12-19 27z" fill="#ff3d74"/></g><g class="x x-st"><path d="M67 66l5.500 13 14 1-11 9 4 14-12.500-8-12.500 8 4-14-11-9 14-1z" fill="#ffc21f" stroke="#a8650a" stroke-width="2"/><path d="M133 66l5.500 13 14 1-11 9 4 14-12.500-8-12.500 8 4-14-11-9 14-1z" fill="#ffc21f" stroke="#a8650a" stroke-width="2"/></g>
<g class="x x-arc"><circle cx="67" cy="86" r="31" fill="#fff6e6" stroke="#ffcf33" stroke-width="7"/><circle cx="133" cy="86" r="31" fill="#fff6e6" stroke="#ffcf33" stroke-width="7"/><path d="M50 92q17-22 34 0M116 92q17-22 34 0" fill="none" stroke="#3a0a32" stroke-width="8" stroke-linecap="round"/></g>
<g class="x x-wk"><circle cx="133" cy="86" r="31" fill="#fff6e6" stroke="#ffcf33" stroke-width="7"/><path d="M116 88q17 12 34 0" fill="none" stroke="#3a0a32" stroke-width="8" stroke-linecap="round"/></g>
<path class="x x-lid" d="M36 86a31 31 0 0 1 62 0q-31-12-62 0zM102 86a31 31 0 0 1 62 0q-31-12-62 0z" fill="#148f8a"/>
<path class="x x-br" d="M42 42q20-14 44-2M114 34q24-10 44 8" fill="none" stroke="#0b5f63" stroke-width="7" stroke-linecap="round"/>
<g class="x x-bo"><ellipse cx="100" cy="124" rx="11" ry="13" fill="#7a1244"/><path d="M100 94l-14 12h28z" fill="#ff8a3d"/></g>
<path class="x x-lash" d="M40 66l-11-9M50 57l-6-12M160 66l11-9M150 57l6-12" stroke="#3a0a32" stroke-width="5" stroke-linecap="round"/>
<g class="x x-bow"><path d="M100 30L68 14v34zM100 30l32-16v34z" fill="#ff5c8a" stroke="#b81f56" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="30" r="8" fill="#ffe14d"/></g>
<g class="x x-tie"><path d="M100 140l-28-14v28zM100 140l28-14v28z" fill="#e42f6b" stroke="#7a1244" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="140" r="7" fill="#ffe14d"/></g>
<g class="x x-env"><rect x="66" y="142" width="68" height="46" rx="6" fill="#fff" stroke="#3a0a32" stroke-width="4"/><path d="M68 146l32 24 32-24" fill="none" stroke="#3a0a32" stroke-width="4"/><path d="M100 184q-13-9-11-15q4-6 11 0q7-6 11 0q2 6-11 15z" fill="#e42f6b"/></g>
<g class="x x-lupa"><path d="M160 178l16 24" stroke="#7a1244" stroke-width="11" stroke-linecap="round"/><circle cx="146" cy="156" r="27" fill="#bff3ff" fill-opacity=".75" stroke="#ffcf33" stroke-width="7"/><path d="M130 150q5-12 17-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
<g class="x x-hat"><path d="M100-46L52 42q48 18 96 0z" fill="#5a2a9c"/><path d="M36 44q64 26 128 0l-10-13q-54 20-108 0z" fill="#7b46c9"/><path d="M96-6l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffe14d"/><circle cx="118" cy="26" r="5" fill="#ffe14d"/></g>
<g class="x x-cone"><path d="M100-34L70 38q30 12 60 0z" fill="#ff5c8a"/><path d="M89-7l24 11M80 14l42 17" stroke="#ffe14d" stroke-width="7"/><circle cx="100" cy="-36" r="10" fill="#4fe0c0"/></g>
<g class="x x-sun"><path d="M32 70h136l-4 22q-6 26-32 26-24 0-29-28h-6q-5 28-29 28-26 0-32-26z" fill="#2a0724"/><path d="M46 78l18 0-16 22zM116 78h18l-16 22z" fill="#fff" opacity=".35"/></g>
<g class="x x-oc" fill="none" stroke="#3a0a32" stroke-width="6"><circle cx="67" cy="86" r="33"/><circle cx="133" cy="86" r="33"/><path d="M34 80l-10-8M166 80l10-8"/></g>
<path class="x x-cr" d="M62 36l-8-46 27 20 19-32 19 32 27-20-8 46q-38 12-76 0z" fill="#ffd84d" stroke="#a8650a" stroke-width="4" stroke-linejoin="round"/></g></svg></div><h1 id="say1" aria-live="polite"></h1></div>
<main id="m"></main>
</div>
<canvas id="gl"></canvas><canvas id="fx"></canvas>`;
