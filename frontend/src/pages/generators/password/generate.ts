const CHARSETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
};
const AMBIGUOUS = "0O1Il|\u0060'\"";

function randomIndex(max: number) {
  const value = new Uint32Array(1);
  const ceiling = Math.floor(0x1_0000_0000 / max) * max;
  do crypto.getRandomValues(value);
  while (value[0] >= ceiling);
  return value[0] % max;
}

function pick(pool: string) {
  return pool[randomIndex(pool.length)];
}

export function makePasswords(
  count: number,
  length: number,
  selections: { lower: boolean; upper: boolean; numbers: boolean; symbols: boolean; excludeAmbiguous: boolean },
): string[] | null {
  let sets = [
    selections.lower ? CHARSETS.lower : "",
    selections.upper ? CHARSETS.upper : "",
    selections.numbers ? CHARSETS.numbers : "",
    selections.symbols ? CHARSETS.symbols : "",
  ].filter(Boolean);
  if (!sets.length) return null;
  if (selections.excludeAmbiguous) {
    sets = sets.map((set) => [...set].filter((char) => !AMBIGUOUS.includes(char)).join("")).filter(Boolean);
  }
  const pool = [...new Set(sets.join(""))].join("");
  if (!pool) return null;

  return Array.from({ length: count }, () => {
    const characters = sets.map(pick);
    while (characters.length < length) characters.push(pick(pool));
    for (let index = characters.length - 1; index > 0; index--) {
      const swapIndex = randomIndex(index + 1);
      [characters[index], characters[swapIndex]] = [characters[swapIndex], characters[index]];
    }
    return characters.join("");
  });
}
