export type ToolCatalogEntry = {
  id: string;
  title: string;
  category: string;
  description: string;
  keywords: string[];
  operation?: string;
  hint?: string;
  optionLabel?: string;
  options?: string[];
  secretLabel?: string;
  inputHint?: string;
};

export type CryptoToolRouteId =
  | "crypto/base64-encode"
  | "crypto/base64-decode"
  | "crypto/hash"
  | "crypto/hmac"
  | "crypto/url-encode"
  | "crypto/hex"
  | "crypto/jwt"
  | "crypto/aes-gcm";

export const cryptoTools: ToolCatalogEntry[] = [
  { id: "crypto/base64-encode", title: "Base64 Encode", category: "Base64", description: "Encode plain text as Base64.", keywords: ["encode", "text", "binary"], operation: "base64-encode", hint: "Text to Base64", inputHint: "Text to encode" },
  { id: "crypto/base64-decode", title: "Base64 Decode", category: "Base64", description: "Decode Base64 into readable text.", keywords: ["decode", "text", "binary"], operation: "base64-decode", hint: "Base64 to text", inputHint: "Base64 text to decode" },
  { id: "crypto/hash", title: "Hash Generator", category: "Hashing", description: "Generate a one-way digest from text.", keywords: ["sha", "sha-256", "sha-512", "sha-1", "md5", "checksum"], operation: "hash", hint: "SHA-256, SHA-512, and more", optionLabel: "Algorithm", options: ["SHA-256", "SHA-512", "SHA-1", "MD5"] },
  { id: "crypto/hmac", title: "HMAC Generator", category: "Hashing", description: "Create a keyed message authentication code.", keywords: ["keyed hash", "signature", "sha-256", "sha-512"], operation: "hmac", hint: "Keyed message digest", optionLabel: "Algorithm", options: ["SHA-256", "SHA-512"], secretLabel: "Secret key" },
  { id: "crypto/url-encode", title: "URL Encode / Decode", category: "Encoding", description: "Escape or unescape text for use in a URL.", keywords: ["percent encoding", "uri", "escape", "unescape"], operation: "url-encode", hint: "Escape or unescape URL text", optionLabel: "Action", options: ["Encode", "Decode"] },
  { id: "crypto/hex", title: "Hex Encode / Decode", category: "Encoding", description: "Convert between text and hexadecimal values.", keywords: ["hexadecimal", "bytes", "text"], operation: "hex", hint: "Text and hexadecimal", optionLabel: "Action", options: ["Encode", "Decode"] },
  { id: "crypto/jwt", title: "JWT Inspector", category: "Crypto", description: "Inspect the header and payload of a JWT.", keywords: ["json web token", "token", "claims"], operation: "jwt-decode", hint: "Inspect token claims", inputHint: "Paste a JWT token" },
  { id: "crypto/aes-gcm", title: "AES-GCM Workspace", category: "Crypto", description: "Configure an authenticated encryption operation.", keywords: ["aes", "encrypt", "decrypt", "gcm", "passphrase"], operation: "aes-gcm", hint: "Encryption workspace", optionLabel: "Action", options: ["Encrypt", "Decrypt"], secretLabel: "Passphrase" },
];

// Shared catalog for future global search. Add new tools here so their names,
// routes, descriptions, and search terms have one discoverable home.
export const toolRegistry: ToolCatalogEntry[] = [
  ...cryptoTools,
  { id: "converters", title: "Converters", category: "Data & Text", description: "Move data between common formats.", keywords: ["csv", "json", "tsv", "xml", "yaml", "toml"] },
  { id: "converters/csv-to-json", title: "CSV to JSON", category: "Converters", description: "Convert comma-separated data into JSON.", keywords: ["comma separated", "table", "records"] },
  { id: "converters/tsv-to-json", title: "TSV to JSON", category: "Converters", description: "Convert tab-separated data into JSON.", keywords: ["tab separated", "table", "records"] },
  { id: "converters/json-to-csv", title: "JSON to CSV / TSV", category: "Converters", description: "Preview JSON records as a table and export delimited data.", keywords: ["comma separated", "tab separated", "table"] },
  { id: "converters/json-to-xml", title: "JSON to XML", category: "Converters", description: "Convert JSON data into XML.", keywords: ["markup"] },
  { id: "converters/yaml-to-json", title: "YAML to JSON", category: "Converters", description: "Convert YAML data into JSON.", keywords: ["configuration"] },
  { id: "converters/json-to-yaml", title: "JSON to YAML", category: "Converters", description: "Convert JSON data into YAML.", keywords: ["configuration"] },
  { id: "converters/json-to-toml", title: "JSON to TOML", category: "Converters", description: "Convert JSON objects into TOML configuration.", keywords: ["configuration"] },
  { id: "converters/xml-to-json", title: "XML to JSON", category: "Converters", description: "Convert XML data into JSON.", keywords: ["markup"] },
  { id: "generators", title: "Generators", category: "Data & Text", description: "Create identifiers and sample data.", keywords: ["uuid", "password", "lorem", "qr", "timestamp", "random"] },
  { id: "generators/uuid-generator", title: "UUID Generator", category: "Generators", description: "Create UUID values in v4 or v7 format.", keywords: ["guid", "identifier", "random"] },
  { id: "generators/password-generator", title: "Random String Generator", category: "Generators", description: "Create random strings with character controls.", keywords: ["password", "secret", "token", "secure"] },
  { id: "generators/lorem-ipsum-generator", title: "Lorem Ipsum", category: "Generators", description: "Generate placeholder words, sentences, or paragraphs.", keywords: ["dummy text", "placeholder", "copy"] },
  { id: "generators/qr-code", title: "QR Code Generator", category: "Generators", description: "Create a QR code from text or a URL.", keywords: ["barcode", "url", "scan"] },
  { id: "generators/timestamp", title: "Timestamp Generator", category: "Generators", description: "Create Unix timestamps or convert dates.", keywords: ["unix", "epoch", "date", "time"] },
  { id: "generators/random-data", title: "Random Data Generator", category: "Generators", description: "Generate sample names, emails, and numbers.", keywords: ["mock data", "fixture", "test data"] },
  { id: "generators/color-palette", title: "Color Palette Generator", category: "Generators", description: "Create a palette and copy color values.", keywords: ["hex", "rgb", "hsl", "design"] },
  { id: "generators/slug", title: "Slug Generator", category: "Generators", description: "Turn a title into a URL-friendly slug.", keywords: ["url", "permalink", "separator"] },
  { id: "generators/placeholder-image", title: "Placeholder Image Generator", category: "Generators", description: "Create labeled images with custom dimensions.", keywords: ["mock image", "dimensions", "preview"] },
  { id: "generators/css-gradient", title: "CSS Gradient Generator", category: "Generators", description: "Create and copy linear or radial gradient CSS.", keywords: ["style", "background", "linear", "radial"] },
  { id: "json-tools", title: "JSON Tools", category: "Data & Text", description: "Format, validate, compare, and inspect JSON.", keywords: ["json", "format", "validate", "diff"] },
  { id: "speed-test", title: "Speed Test", category: "Network", description: "Check your connection speed.", keywords: ["ping", "download", "upload", "network"] },
  { id: "api-client", title: "API Client", category: "Network", description: "Compose requests and inspect responses.", keywords: ["http", "rest", "request", "response"] },
  { id: "screen-capture", title: "Screen Capture", category: "Media", description: "Capture your screen and prepare recordings.", keywords: ["record", "video", "mpeg"] },
  { id: "image-compressor", title: "Image Compressor", category: "Media", description: "Compress images and compare output size.", keywords: ["image", "resize", "quality", "batch"] },
];

export function searchTools(query: string): ToolCatalogEntry[] {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return toolRegistry;
  return toolRegistry.filter((tool) => {
    const searchable = [tool.title, tool.category, tool.description, ...tool.keywords]
      .join(" ")
      .toLocaleLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
}
