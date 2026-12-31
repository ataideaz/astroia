// QR Code feito no próprio aparelho: o link do presente nunca passa por outro site.
// Versão 5, correção M, máscara 0: cabe até 84 letras, mais que o link do presente.
const SIZE = 37, DATA = 43, ECC = 24;
const EXP: number[] = [], LOG: number[] = [];
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x = x << 1 ^ (x & 128 ? 285 : 0); }
const mul = (a: number, b: number) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

function ecc(data: number[]) {
  let gen = [1];
  for (let i = 0; i < ECC; i++) gen = [...gen, 0].map((v, k) => v ^ (k ? mul(gen[k - 1], EXP[i]) : 0));
  const rest = Array<number>(ECC).fill(0);
  for (const byte of data) { const lead = byte ^ rest.shift()!; rest.push(0); for (let i = 0; i < ECC; i++) rest[i] ^= mul(gen[i + 1], lead); }
  return rest;
}

/** Quadradinhos do QR Code (true = escuro). */
export function qrCode(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > 84) throw new Error("texto grande");
  let bits = "0100" + bytes.length.toString(2).padStart(8, "0") + bytes.map((b) => b.toString(2).padStart(8, "0")).join("") + "0000";
  bits = bits.padEnd(Math.ceil(bits.length / 8) * 8, "0").slice(0, DATA * 16);
  const data = bits.match(/.{8}/g)!.map((b) => parseInt(b, 2));
  for (let i = 0; data.length < DATA * 2; i++) data.push(i % 2 ? 17 : 236);
  const blocks = [data.slice(0, DATA), data.slice(DATA)], checks = blocks.map(ecc), all: number[] = [];
  for (let i = 0; i < DATA; i++) all.push(blocks[0][i], blocks[1][i]);
  for (let i = 0; i < ECC; i++) all.push(checks[0][i], checks[1][i]);

  const grid: Array<Array<boolean | null>> = Array.from({ length: SIZE }, () => Array<boolean | null>(SIZE).fill(null));
  const square = (row: number, col: number, r: number) => { for (let y = -r - (r === 3 ? 1 : 0); y <= r + (r === 3 ? 1 : 0); y++) for (let x = -r - (r === 3 ? 1 : 0); x <= r + (r === 3 ? 1 : 0); x++) { const d = Math.max(Math.abs(x), Math.abs(y)); if (grid[row + y]?.[col + x] !== undefined) grid[row + y][col + x] = r === 3 ? d !== 2 && d !== 4 : d !== 1; } };
  square(3, 3, 3); square(3, SIZE - 4, 3); square(SIZE - 4, 3, 3); square(30, 30, 2);
  for (let i = 8; i < SIZE - 8; i++) grid[6][i] = grid[i][6] = i % 2 === 0;
  // Formato: correção M + máscara 0.
  const format = [..."101010000010010"].map((b) => b === "1");
  for (let i = 0; i < 15; i++) {
    const [y, x] = i < 6 ? [8, i] : i < 8 ? [8, i + 1] : i === 8 ? [7, 8] : [14 - i, 8];
    grid[y][x] = format[i];
    if (i < 7) grid[SIZE - 1 - i][8] = format[i]; else grid[8][SIZE - 15 + i] = format[i];
  }
  grid[SIZE - 8][8] = true;
  let at = 0;
  for (let right = SIZE - 1, up = true; right > 0; right -= 2, up = !up) {
    if (right === 6) right = 5;
    for (let k = 0; k < SIZE; k++) for (const x of [right, right - 1]) {
      const y = up ? SIZE - 1 - k : k;
      if (grid[y][x] !== null) continue;
      const bit = at < all.length * 8 && Boolean(all[at >> 3] >> (7 - (at & 7)) & 1); at++;
      grid[y][x] = bit !== ((x + y) % 2 === 0);
    }
  }
  return grid as boolean[][];
}
