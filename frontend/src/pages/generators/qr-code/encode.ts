// QR Code Model 2, byte mode, error correction level L (versions 1–4).
// Self-contained so codes can be generated offline.
const SPECS = [
  { size: 21, data: 19, ecc: 7, alignment: [] as number[] },
  { size: 25, data: 34, ecc: 10, alignment: [18] },
  { size: 29, data: 55, ecc: 15, alignment: [22] },
  { size: 33, data: 80, ecc: 20, alignment: [26] },
];
function multiply(x: number, y: number) {
  let result = 0;
  for (let i = 7; i >= 0; i--) {
    result = (result << 1) ^ ((result >>> 7) * 0x11d);
    result ^= ((y >>> i) & 1) * x;
  }
  return result;
}
function errorCorrection(data: number[], degree: number) {
  let polynomial = [1], root = 1;
  for (let i = 0; i < degree; i++) {
    const next = Array(polynomial.length + 1).fill(0);
    polynomial.forEach((coefficient, j) => { next[j] ^= coefficient; next[j + 1] ^= multiply(coefficient, root); });
    polynomial = next; root = multiply(root, 2);
  }
  const remainder = Array(degree).fill(0);
  for (const byte of data) {
    const factor = byte ^ remainder.shift()!; remainder.push(0);
    for (let i = 0; i < degree; i++) remainder[i] ^= multiply(polynomial[i + 1], factor);
  }
  return remainder;
}
export function encodeQRCode(value: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(value)];
  const version = SPECS.find(({ data }) => bytes.length <= data - 2);
  if (!version) throw new Error("QR content is too long (maximum 78 UTF-8 bytes).");
  const { size, data: dataLength, ecc, alignment } = version;
  const bits: number[] = [];
  const append = (number: number, length: number) => { for (let i = length - 1; i >= 0; i--) bits.push((number >>> i) & 1); };
  append(4, 4); append(bytes.length, 8); bytes.forEach((byte) => append(byte, 8));
  const maxBits = dataLength * 8;
  for (let i = 0; i < Math.min(4, maxBits - bits.length); i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let pad = 0xec; data.length < dataLength; pad ^= 0xec ^ 0x11) data.push(pad);
  const all = [...data, ...errorCorrection(data, ecc)];
  const matrix: (boolean | null)[][] = Array.from({ length: size }, () => Array(size).fill(null));
  const set = (x: number, y: number, dark: boolean) => { matrix[y][x] = dark; };
  const finder = (left: number, top: number) => {
    for (let dy = -1; dy <= 7; dy++) for (let dx = -1; dx <= 7; dx++) {
      const x = left + dx, y = top + dy;
      if (x >= 0 && y >= 0 && x < size && y < size) set(x, y, dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6 && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)));
    }
  };
  finder(0, 0); finder(size - 7, 0); finder(0, size - 7);
  for (let i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const position of alignment) for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(position + dx, position + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  const format = 0b01000; // Error correction L and mask 0.
  let remainder = format << 10;
  for (let bit = 14; bit >= 10; bit--) if ((remainder >>> bit) & 1) remainder ^= 0x537 << (bit - 10);
  const formatBits = ((format << 10) | remainder) ^ 0x5412;
  const bitAt = (index: number) => ((formatBits >>> index) & 1) !== 0;
  for (let i = 0; i <= 5; i++) set(8, i, bitAt(i));
  set(8, 7, bitAt(6)); set(8, 8, bitAt(7)); set(7, 8, bitAt(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bitAt(i));
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bitAt(i));
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, bitAt(i));
  set(8, size - 8, true);
  let bitIndex = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
      for (let offset = 0; offset < 2; offset++) {
        const x = right - offset;
        if (matrix[y][x] === null) {
          const dark = bitIndex < all.length * 8 && ((all[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1) !== 0;
          set(x, y, dark !== ((x + y) % 2 === 0)); bitIndex++;
        }
      }
    }
  }
  return matrix.map((row) => row.map((cell) => cell ?? false));
}
