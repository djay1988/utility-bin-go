export function makeUUIDs(
  count: number,
  version: "v4" | "v7",
  uppercase: boolean,
  hyphens: boolean,
): string[] {
  return Array.from({ length: count }, () => {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    if (version === "v7") {
      let timestamp = Date.now();
      for (let index = 5; index >= 0; index--) {
        bytes[5 - index] = timestamp & 255;
        timestamp = Math.floor(timestamp / 256);
      }
    }
    bytes[6] = (bytes[6] & 15) | (version === "v7" ? 112 : 64);
    bytes[8] = (bytes[8] & 63) | 128;
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    let value = hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
    if (uppercase) value = value.toUpperCase();
    if (!hyphens) value = value.replaceAll("-", "");
    return value;
  });
}
