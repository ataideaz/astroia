// O céu do nascimento e os encontros dele com o céu de 2027. Só no servidor.
import { GeoVector, MakeTime, RotateVector, Rotation_EQJ_ECT, SphereFromVector, Body } from "astronomy-engine";

const DAY = 86400000, START = Date.UTC(2027, 0, 1, 15);
const turn = (x: number) => ((x % 360) + 360) % 360;
/** Diferença entre duas longitudes, de -180 a 180. */
function gap(a: number, b: number) {
  let d = a - b;
  while (d >= 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}
function longitude(body: Body, time: number) {
  const at = MakeTime(new Date(time));
  return SphereFromVector(RotateVector(Rotation_EQJ_ECT(at), GeoVector(body, at, true))).lon;
}

export type Sky = { lon: number[]; sign: number[]; /** a Lua trocou de signo naquele dia: sem a hora, é o mais provável */ moonMaybe: boolean };
// O mesmo mapa é lido várias vezes na mesma visita: guarda os últimos.
const skies = new Map<string, Sky>();
/** Sol, Lua, Mercúrio, Vênus, Marte e Júpiter ao meio-dia de Brasília do dia do nascimento. */
export function natalSky(birthDate: string): Sky {
  const known = skies.get(birthDate);
  if (known) return known;
  const [y, m, d] = birthDate.split("-").map(Number);
  const noon = Date.UTC(y, m - 1, d, 15);
  const lon = [Body.Sun, Body.Moon, Body.Mercury, Body.Venus, Body.Mars, Body.Jupiter].map((b) => longitude(b, noon));
  const sign = lon.map((x) => Math.floor(x / 30));
  const moonAt = (t: number) => Math.floor(longitude(Body.Moon, t) / 30);
  const sky = { lon, sign, moonMaybe: moonAt(noon - DAY / 2) !== moonAt(noon + DAY / 2) };
  if (skies.size > 40) skies.clear();
  skies.set(birthDate, sky);
  return sky;
}

// Longitude de 5 em 5 dias em 2027 (astronomy-engine, meio-dia de Brasília; erro da interpolação: 0,08°).
const TABLE = [[234.1,239.2,244.5,249.9,255.4,260.9,266.6,272.3,278.1,283.9,289.8,295.7,301.6,307.6,313.5,319.5,325.5,331.5,337.6,343.6,349.7,355.7,1.8,7.8,13.9,20,26,32.1,38.2,44.3,50.4,56.5,62.6,68.7,74.8,80.9,87,93.1,99.2,105.4,111.5,117.7,123.8,130,136.2,142.3,148.5,154.7,160.9,167.1,173.3,179.5,185.7,191.9,198.1,204.4,210.6,216.8,223,229.2,235.4,241.6,247.8,254,260.2,266.4,272.6,278.8,285,291.2,297.3,303.5,309.6,315.8,321.9],[159.9,160.3,160.4,160.2,159.6,158.7,157.5,156,154.3,152.4,150.4,148.4,146.6,144.9,143.5,142.3,141.6,141.1,140.9,141.1,141.5,142.2,143.2,144.3,145.7,147.2,148.9,150.8,152.7,154.8,157,159.3,161.6,164.1,166.6,169.2,171.9,174.6,177.4,180.2,183.1,186,189,192,195.1,198.2,201.3,204.5,207.8,211,214.3,217.6,221,224.4,227.8,231.3,234.8,238.3,241.9,245.5,249.1,252.8,256.4,260.1,263.9,267.6,271.4,275.2,279,282.9,286.7,290.6,294.5,298.4,302.3],[146.4,146.1,145.6,145.1,144.6,144,143.4,142.8,142.1,141.4,140.8,140.2,139.6,139,138.5,138.1,137.7,137.4,137.2,137.1,137,137,137.1,137.3,137.5,137.8,138.2,138.7,139.2,139.7,140.4,141,141.8,142.5,143.3,144.2,145.1,146,146.9,147.9,148.9,149.9,150.9,152,153,154.1,155.2,156.2,157.3,158.4,159.5,160.6,161.7,162.7,163.8,164.8,165.8,166.8,167.8,168.8,169.7,170.6,171.4,172.2,173,173.7,174.4,175,175.6,176.1,176.5,176.8,177.1,177.3,177.5]];
const sun = (i: number) => {
  const n = (START + i * DAY) / DAY - 10957.5, g = ((357.528 + 0.9856003 * n) * Math.PI) / 180;
  return turn(280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
};
/** [Sol, Vênus, Marte, Júpiter][dia de 2027] */
const YEAR = [
  Array.from({ length: 365 }, (_, i) => sun(i)),
  ...TABLE.map((t) => Array.from({ length: 365 }, (_, i) => { const k = Math.floor(i / 5); return turn(t[k] + gap(t[k + 1], t[k]) * ((i % 5) / 5)); })),
];

export type Meet = { month: number; day: number; who: number; natal: number; angle: number; power: number };
const ANGLES: Array<[number, number]> = [[0, 10], [120, 5], [60, 4], [180, 4.5]];
const WHO = [1, 1.1, 0.75, 0.3];
// Contas por mapa e por planeta do nascimento, feitas uma vez só em cada leitura.
const meetCache = new WeakMap<Sky, Meet[][]>(), touchCache = new WeakMap<Sky, number[][]>();
const DATE = Array.from({ length: 365 }, (_, i) => { const d = new Date(Date.UTC(2027, 0, 1 + i)); return [d.getUTCMonth(), d.getUTCDate()]; });

function meetingsOf(sky: Sky, natal: number) {
  const out: Meet[] = [];
  YEAR.forEach((track, who) => {
    for (const [angle, weight] of ANGLES) for (const target of angle === 0 || angle === 180 ? [angle] : [angle, -angle]) {
      let a = gap(track[0], sky.lon[natal] + target);
      for (let i = 0; i < 364; i++) {
        const b = gap(track[i + 1], sky.lon[natal] + target);
        if (a * b <= 0 && b !== 0 && Math.abs(a) < 5 && Math.abs(b) < 5) {
          const [month, day] = DATE[Math.abs(a) <= Math.abs(b) ? i : i + 1];
          out.push({ month, day, who, natal, angle, power: weight * (who === 3 ? 1.1 : WHO[who]) });
        }
        a = b;
      }
    }
  });
  return out;
}
/** Dias de 2027 em que um planeta do céu faz ângulo exato com planetas do nascimento. */
export function meetings(sky: Sky, natals: number[]): Meet[] {
  let cache = meetCache.get(sky);
  if (!cache) meetCache.set(sky, (cache = []));
  return natals.flatMap((natal) => (cache[natal] ??= meetingsOf(sky, natal)));
}
/** Quanto o céu de cada mês toca um planeta do nascimento (perto do ângulo exato vale mais). */
export function touch(sky: Sky, natal: number): number[] {
  let cache = touchCache.get(sky);
  if (!cache) touchCache.set(sky, (cache = []));
  return (cache[natal] ??= (() => {
    const months = Array<number>(12).fill(0);
    YEAR.forEach((track, who) => track.forEach((lon, i) => {
      const distance = Math.abs(gap(lon, sky.lon[natal]));
      for (const [angle, weight] of ANGLES) { const off = Math.abs(distance - angle); if (off < 6) months[DATE[i][0]] += weight * WHO[who] * (1 - off / 6); }
    }));
    return months;
  })());
}
