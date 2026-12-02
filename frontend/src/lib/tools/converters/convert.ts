export function delimitedToJSON(input: string, delimiter: string, lowercaseKeys = false): string {
  const text = input.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') quoted = false;
      else cell += character;
      continue;
    }
    if (character === '"' && cell.length === 0) quoted = true;
    else if (character === delimiter) { row.push(cell); cell = ""; }
    else if (character === "\n" || character === "\r") {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += character;
  }
  if (quoted) throw new Error("A quoted value is missing its closing quote.");
  if (cell.length > 0 || row.length > 0) { row.push(cell); rows.push(row); }
  const nonEmptyRows = rows.filter((cells) => cells.some((value) => value.trim().length > 0));
  if (nonEmptyRows.length === 0) return "";

  const used = new Map<string, number>();
  const headers = nonEmptyRows[0].map((value, index) => {
    const base = (lowercaseKeys ? value.toLowerCase() : value).trim() || `column${index + 1}`;
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    return count === 1 ? base : `${base}_${count}`;
  });
  const records = nonEmptyRows.slice(1).map((values) => Object.fromEntries(
    headers.map((header, index) => [header, values[index] ?? ""]),
  ));
  return JSON.stringify(records, null, 2);
}

export function jsonToRecords(input: string): Record<string, unknown>[] {
  const parsed: unknown = JSON.parse(input);
  const records = Array.isArray(parsed) ? parsed : [parsed];
  if (!records.every((record) => record !== null && typeof record === "object" && !Array.isArray(record))) {
    throw new Error("JSON must be an object or an array of objects.");
  }
  return records as Record<string, unknown>[];
}

function cellText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function recordsToCSV(records: Record<string, unknown>[], delimiter = ","): { headers: string[]; rows: string[][]; csv: string } {
  const headers = [...new Set(records.flatMap((record) => Object.keys(record)))];
  const rows = records.map((record) => headers.map((header) => cellText(record[header])));
  const encode = (value: string) => value.includes(delimiter) || value.includes('"') || /[\r\n]/.test(value)
    ? `"${value.replace(/"/g, '""')}"`
    : value;
  const csv = headers.length === 0 ? "" : [headers, ...rows].map((line) => line.map(encode).join(delimiter)).join("\r\n");
  return { headers, rows, csv };
}
